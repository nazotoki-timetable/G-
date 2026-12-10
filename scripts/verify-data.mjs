import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const dataDir = path.join(root, 'data');

const ctx = vm.createContext({ window: {} });
vm.runInContext(fs.readFileSync(path.join(dataDir, 'domains.js'), 'utf8'), ctx);

const domains = ctx.window.G_DOMAINS || [];
if (domains.length !== 10) {
  console.error(`Expected 10 domains, got ${domains.length}`);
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

for (const q of questions) {
  perDomainQ[q.domain] = (perDomainQ[q.domain] || 0) + 1;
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
  }
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    console.error(`Invalid answer index in ${q.id}: ${q.answer}`);
    errors++;
  }
  if (!String(q.explain || '').trim() || !String(q.keyTerm || '').trim() || !String(q.topic || '').trim()) {
    console.error(`Missing explain/keyTerm/topic in ${q.id}`);
    errors++;
  }
  perDomainAns[q.domain] = perDomainAns[q.domain] || [0, 0, 0, 0];
  if (q.answer >= 0 && q.answer <= 3) perDomainAns[q.domain][q.answer]++;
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

for (const d of domains) {
  const qc = perDomainQ[d.id] || 0;
  const tc = perDomainT[d.id] || 0;
  console.log(`${d.id} (${d.name}): ${qc} questions (ans dist ${JSON.stringify(perDomainAns[d.id] || [])}), ${tc} terms`);
  if (qc !== 60) {
    console.error(`Domain ${d.id} expected 60 questions, got ${qc}`);
    errors++;
  }
  if (tc !== 25) {
    console.error(`Domain ${d.id} expected 25 terms, got ${tc}`);
    errors++;
  }
}

console.log(`TOTAL: ${questions.length} questions, ${terms.length} terms, errors=${errors}`);
if (errors > 0 || questions.length !== 600 || terms.length !== 250) {
  process.exit(1);
}
