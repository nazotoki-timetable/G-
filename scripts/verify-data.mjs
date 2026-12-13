import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const dataDir = path.join(root, 'data');

const domainArgIdx = process.argv.indexOf('--domain');
const targetDomain = domainArgIdx >= 0 ? process.argv[domainArgIdx + 1] : null;

const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(dataDir, 'domains.js'), 'utf8'), ctx);

const allDomains = ctx.window.G_DOMAINS || [];
if (allDomains.length !== 10) {
  console.error(`Expected 10 domains, got ${allDomains.length}`);
  process.exit(1);
}

const domains = targetDomain ? allDomains.filter((d) => d.id === targetDomain) : allDomains;
if (domains.length === 0) {
  console.error(`Unknown domain: ${targetDomain}`);
  process.exit(1);
}

for (const d of domains) {
  const qFile = path.join(dataDir, `questions-${d.id}.js`);
  const tFile = path.join(dataDir, `terms-${d.id}.js`);
  if (!fs.existsSync(qFile)) {
    console.error(`Missing ${qFile}`);
    process.exit(1);
  }
  if (!fs.existsSync(tFile)) {
    console.error(`Missing ${tFile}`);
    process.exit(1);
  }
  vm.runInContext(fs.readFileSync(qFile, 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(tFile, 'utf8'), ctx);
}

const questions = ctx.window.G_QUESTIONS || [];
const terms = ctx.window.G_TERMS || [];

let errors = 0;
const qIds = new Set();
const qTexts = new Set();
const perDomainQ = {};
const perDomainAns = {};
const perDomainLongest = {};
const perDomainRatio125 = {};
const perDomainRatio135 = {};
const perDomainExtreme = {};
const extremeRe = /一切|絶対に|まったく|全く|壊れ|ランダムに削除|常に0|すべて0|物理的に|禁止され/;

for (const q of questions) {
  const dom = q.domain;
  perDomainQ[dom] = (perDomainQ[dom] || 0) + 1;
  if (!q.id || qIds.has(q.id)) {
    console.error(`Duplicate or missing question id: ${q.id}`);
    errors++;
  }
  qIds.add(q.id);
  const normQ = String(q.q || '').trim();
  if (!normQ || qTexts.has(normQ)) {
    console.error(`Duplicate or empty question text in ${q.id}: ${normQ.slice(0, 40)}`);
    errors++;
  }
  qTexts.add(normQ);
  if (!Array.isArray(q.choices) || q.choices.length !== 4 || q.choices.some((c) => !String(c || '').trim())) {
    console.error(`Invalid choices in ${q.id}`);
    errors++;
    continue;
  }
  if (new Set(q.choices.map((c) => c.trim())).size !== 4) {
    console.error(`Duplicate choices within ${q.id}`);
    errors++;
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    console.error(`Invalid answer index in ${q.id}: ${q.answer}`);
    errors++;
    continue;
  }
  if (!String(q.explain || '').trim() || !String(q.keyTerm || '').trim() || !String(q.topic || '').trim()) {
    console.error(`Missing explain/keyTerm/topic in ${q.id}`);
    errors++;
  }

  perDomainAns[dom] = perDomainAns[dom] || [0, 0, 0, 0];
  perDomainAns[dom][q.answer]++;

  const lens = q.choices.map((c) => c.trim().length);
  const ansLen = lens[q.answer];
  const wrongLens = lens.filter((_, i) => i !== q.answer);
  const avgWrong = wrongLens.reduce((a, b) => a + b, 0) / 3;
  const maxLen = Math.max(...lens);

  if (ansLen === maxLen && lens.filter((l) => l === maxLen).length === 1) {
    perDomainLongest[dom] = (perDomainLongest[dom] || 0) + 1;
  }
  const ratio = ansLen / Math.max(1, avgWrong);
  if (ratio > 1.25) {
    perDomainRatio125[dom] = (perDomainRatio125[dom] || 0) + 1;
    if (ratio > 1.35) {
      perDomainRatio135[dom] = (perDomainRatio135[dom] || 0) + 1;
      console.error(`Length bias >1.35x in ${q.id} (ans=${ansLen}, avgWrong=${avgWrong.toFixed(1)}, lens=${JSON.stringify(lens)})`);
    }
  }
  const hasExt = q.choices.some((c, i) => i !== q.answer && extremeRe.test(c));
  if (hasExt) {
    perDomainExtreme[dom] = (perDomainExtreme[dom] || 0) + 1;
    console.warn(`Extreme distractor wording in ${q.id}`);
  }
}

const tIds = new Set();
const tNames = new Set();
const perDomainT = {};

for (const t of terms) {
  perDomainT[t.domain] = (perDomainT[t.domain] || 0) + 1;
  if (!t.id || tIds.has(t.id)) {
    console.error(`Duplicate or missing term id: ${t.id}`);
    errors++;
  }
  tIds.add(t.id);
  const normJp = String(t.jp || '').trim();
  if (!normJp || tNames.has(normJp)) {
    console.error(`Duplicate or empty term jp in ${t.id}: ${normJp}`);
    errors++;
  }
  tNames.add(normJp);
  for (const field of ['typoA', 'typoB', 'en', 'jp', 'oneLine', 'vsTerm', 'vsDesc']) {
    if (!String(t[field] || '').trim()) {
      console.error(`Missing ${field} in term ${t.id}`);
      errors++;
    }
  }
  if (!Array.isArray(t.aliases)) {
    console.error(`aliases must be array in term ${t.id}`);
    errors++;
  }
}

let totalLongest = 0;
let totalR125 = 0;
let totalR135 = 0;
let totalExt = 0;

for (const d of domains) {
  const qc = perDomainQ[d.id] || 0;
  const tc = perDomainT[d.id] || 0;
  const lng = perDomainLongest[d.id] || 0;
  const r125 = perDomainRatio125[d.id] || 0;
  const r135 = perDomainRatio135[d.id] || 0;
  const ext = perDomainExtreme[d.id] || 0;
  const dist = perDomainAns[d.id] || [0, 0, 0, 0];
  totalLongest += lng;
  totalR125 += r125;
  totalR135 += r135;
  totalExt += ext;

  const lngPct = qc ? Math.round((lng / qc) * 100) : 0;
  console.log(`${d.id} (${d.name}): ${qc}q ${tc}t | ans=${JSON.stringify(dist)} | longestAns=${lng}/${qc}(${lngPct}%) | ratio>1.25=${r125} (>1.35=${r135}) | extreme=${ext}`);

  if (qc !== 60) {
    console.error(`FAIL ${d.id}: expected 60 questions, got ${qc}`);
    errors++;
  }
  if (tc < 25) {
    console.error(`FAIL ${d.id}: expected at least 25 terms, got ${tc}`);
    errors++;
  }
  if (dist.some((n) => n < 12 || n > 18)) {
    console.error(`FAIL ${d.id}: answer distribution imbalanced ${JSON.stringify(dist)} (need 12..18 each)`);
    errors++;
  }
  if (lng > 21) {
    console.error(`FAIL ${d.id}: longestAns=${lng} (${lngPct}%) exceeds max 21 (35%)`);
    errors++;
  }
  if (r135 > 0) {
    console.error(`FAIL ${d.id}: ${r135} questions have ansLen/avgWrong > 1.35`);
    errors++;
  }
  if (r125 > 3) {
    console.error(`FAIL ${d.id}: ${r125} questions have ansLen/avgWrong > 1.25 (max 3)`);
    errors++;
  }
  if (ext > 2) {
    console.error(`FAIL ${d.id}: ${ext} questions have extreme distractor wording (max 2)`);
    errors++;
  }
}

const overallPct = questions.length ? Math.round((totalLongest / questions.length) * 100) : 0;
console.log(`SUMMARY: ${questions.length}q, ${terms.length}t | longestAns=${totalLongest}/${questions.length}(${overallPct}%) | ratio>1.25=${totalR125} (>1.35=${totalR135}) | extreme=${totalExt} | errors=${errors}`);

const expectedQ = targetDomain ? 60 : 600;
const expectedTMin = targetDomain ? 25 : 250;
if (errors > 0 || questions.length !== expectedQ || terms.length < expectedTMin) {
  process.exit(1);
}
