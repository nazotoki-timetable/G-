(() => {
  'use strict';

  const PASSCODE = '0116';
  const EXAM_DATE_ISO = '2027-01-16T13:00:00+09:00';
  const STORAGE_KEY = 'gtest-poster-state-v1';

  const DOMAINS = window.G_DOMAINS || [];
  const QUESTIONS = window.G_QUESTIONS || [];
  const TERMS = window.G_TERMS || [];

  const defaultState = () => ({
    unlocked: false,
    soundOn: true,
    levelFilter: '1', // '1' = ★基礎, '2' = ★★本番, 'all' = すべて
    todayDate: todayKey(),
    todayCount: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    combo: 0,
    maxCombo: 0,
    qStats: {},      // { [qid]: { attempts, correct, weak } }
    termMaster: {},  // { [tid]: 'ok' | 'again' }
  });

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!raw) return defaultState();
      const s = { ...defaultState(), ...raw };
      if (s.todayDate !== todayKey()) {
        s.todayDate = todayKey();
        s.todayCount = 0;
      }
      return s;
    } catch {
      return defaultState();
    }
  }

  const state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  // ============== WEB AUDIO SFX (Sakurai: sharp attack, clean tail) ==============
  let audioCtx = null;
  function getAudio() {
    if (!state.soundOn) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playSfx(type, combo = 0) {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'hit') {
      const semi = Math.min(combo, 12);
      const base = 523.25 * Math.pow(2, semi / 12);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(base, now);
      osc.frequency.exponentialRampToValueAtTime(base * 1.5, now + 0.045);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
    } else if (type === 'miss') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.linearRampToValueAtTime(125, now + 0.14);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now);
      osc.stop(now + 0.17);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(680, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  }

  // ============== DOM REFS ==============
  const lockScreen = document.getElementById('lock-screen');
  const lockDots = [...document.querySelectorAll('#lock-dots .lock-dot')];
  const lockDotsWrap = document.getElementById('lock-dots');
  const lockStatus = document.getElementById('lock-status');
  const appShell = document.getElementById('app-shell');
  const stage = document.getElementById('stage');
  const fxFlash = document.getElementById('fx-flash');
  const fxSlash = document.getElementById('fx-slash');
  const fxSlashLabel = document.getElementById('fx-slash-label');
  const comboBadge = document.getElementById('combo-badge');
  const soundToggle = document.getElementById('sound-toggle');

  // ============== LOCK SCREEN ==============
  let pinInput = '';
  function renderPinDots() {
    lockDots.forEach((dot, idx) => {
      dot.classList.toggle('is-filled', idx < pinInput.length);
    });
  }

  function unlockApp() {
    state.unlocked = true;
    saveState();
    lockScreen.classList.add('is-hidden');
    lockScreen.setAttribute('aria-hidden', 'true');
    appShell.classList.remove('is-hidden');
    renderHome();
    renderTermPoster();
    renderIndex();
  }

  function handlePinDigit(d) {
    if (pinInput.length >= 4) return;
    playSfx('tap');
    pinInput += d;
    lockStatus.textContent = '';
    renderPinDots();
    if (pinInput.length === 4) {
      if (pinInput === PASSCODE) {
        playSfx('hit', 4);
        setTimeout(unlockApp, 120);
      } else {
        playSfx('miss');
        lockDotsWrap.classList.remove('is-error');
        void lockDotsWrap.offsetWidth;
        lockDotsWrap.classList.add('is-error');
        lockStatus.textContent = 'パスコードが違います';
        setTimeout(() => {
          pinInput = '';
          renderPinDots();
        }, 280);
      }
    }
  }

  document.querySelectorAll('.pad-key').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const d = btn.dataset.digit;
      const act = btn.dataset.action;
      if (d !== undefined) handlePinDigit(d);
      else if (act === 'clear') {
        pinInput = '';
        lockStatus.textContent = '';
        renderPinDots();
      } else if (act === 'back') {
        pinInput = pinInput.slice(0, -1);
        renderPinDots();
      }
    });
  });

  // Initial unlock check runs after all views and listeners are initialized below.

  // ============== NAVIGATION ==============
  let activeView = 'home';
  const navTabs = [...document.querySelectorAll('.nav-tab')];
  const views = [...document.querySelectorAll('.view')];

  function switchView(viewName) {
    if (!['home', 'drill', 'terms', 'index'].includes(viewName)) return;
    activeView = viewName;
    navTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.nav === viewName));
    views.forEach((v) => v.classList.toggle('is-active', v.dataset.view === viewName));
    stage.scrollTop = 0;

    if (viewName === 'home') renderHome();
    if (viewName === 'drill' && drillQueue.length === 0) startDrillSession('blitz', null, 10);
    if (viewName === 'terms') renderTermPoster();
    if (viewName === 'index') renderIndex();
  }

  navTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      playSfx('tap');
      switchView(tab.dataset.nav);
    });
  });

  // Sound toggle & Combo UI
  function syncHeaderMeta() {
    soundToggle.textContent = state.soundOn ? 'SFX ON' : 'SFX OFF';
    soundToggle.classList.toggle('is-muted', !state.soundOn);

    const c = state.combo || 0;
    if (c >= 2) {
      comboBadge.textContent = `${c} COMBO`;
      comboBadge.classList.remove('is-hidden');
    } else {
      comboBadge.classList.add('is-hidden');
    }

    let tier = '0';
    if (c >= 10) tier = '3';
    else if (c >= 5) tier = '2';
    else if (c >= 2) tier = '1';
    appShell.setAttribute('data-combo-tier', tier);
  }

  soundToggle.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    saveState();
    syncHeaderMeta();
    if (state.soundOn) playSfx('tap');
  });

  syncHeaderMeta();

  // ============== SAKURAI HIT FEEDBACK ==============
  function triggerHitFx(isOk, combo) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    if (isOk) {
      appShell.classList.add('is-hitstop');
      fxFlash.classList.remove('is-active');
      fxSlash.classList.remove('is-active');
      void fxFlash.offsetWidth;
      fxSlashLabel.textContent = combo >= 3 ? `${combo} HIT!` : 'HIT!';
      fxFlash.classList.add('is-active');
      fxSlash.classList.add('is-active');

      setTimeout(() => {
        appShell.classList.remove('is-hitstop');
        appShell.classList.remove('is-shake-ok');
        void appShell.offsetWidth;
        appShell.classList.add('is-shake-ok');
      }, 68);
    } else {
      appShell.classList.remove('is-shake-ng');
      void appShell.offsetWidth;
      appShell.classList.add('is-shake-ng');
    }
  }

  // ============== VIEW 1: HOME ==============
  function getWeakQuestionIds() {
    return Object.keys(state.qStats).filter((id) => state.qStats[id]?.weak);
  }

  function getLevelQuestions() {
    if (state.levelFilter === '1') return QUESTIONS.filter((q) => q.level === 1);
    if (state.levelFilter === '2') return QUESTIONS.filter((q) => q.level === 2);
    return QUESTIONS;
  }

  function syncLevelButtons() {
    document.querySelectorAll('.lvl-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.lvl === (state.levelFilter || '1'));
    });
  }

  document.querySelectorAll('.lvl-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.levelFilter = btn.dataset.lvl;
      saveState();
      playSfx('tap');
      renderHome();
    });
  });

  function renderHome() {
    syncLevelButtons();
    const levelQs = getLevelQuestions();
    const now = new Date();
    const exam = new Date(EXAM_DATE_ISO);
    const diffDays = Math.max(0, Math.ceil((exam.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
    document.getElementById('home-days-num').textContent = String(diffDays);
    document.getElementById('home-days-caption').textContent = diffDays === 0 ? '本日が本番試験！' : `本番まであと ${diffDays} 日`;

    const dailyGoal = 60;
    const pctToday = Math.min(100, Math.round((state.todayCount / dailyGoal) * 100));
    document.getElementById('home-today-count').textContent = `${state.todayCount} / ${dailyGoal} 問`;
    document.getElementById('home-today-bar').style.width = `${pctToday}%`;

    document.getElementById('stat-total-ans').textContent = String(state.totalAnswered);
    const acc = state.totalAnswered ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    document.getElementById('stat-acc').textContent = `${acc}%`;
    const masteredTerms = Object.values(state.termMaster).filter((v) => v === 'ok').length;
    document.getElementById('stat-terms').textContent = `${masteredTerms}/${TERMS.length}`;
    document.getElementById('stat-max-combo').textContent = String(state.maxCombo);

    const weakIds = getWeakQuestionIds();
    document.getElementById('weak-kicker').textContent = `WEAKNESS ×${weakIds.length}`;
    const lvlName = state.levelFilter === '1' ? '★基礎' : state.levelFilter === '2' ? '★★本番' : '全レベル';
    document.getElementById('btn-blitz-sub').textContent = `${lvlName} ${levelQs.length}問から出題`;

    const list = document.getElementById('domain-list');
    list.innerHTML = '';
    for (const d of DOMAINS) {
      const qs = levelQs.filter((q) => q.domain === d.id);
      let att = 0;
      let cor = 0;
      for (const q of qs) {
        const st = state.qStats[q.id];
        if (st && st.attempts > 0) {
          att++;
          if (!st.weak && st.correct > 0) cor++;
        }
      }
      const pct = qs.length ? Math.round((cor / qs.length) * 100) : 0;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `domain-row ${pct < 50 ? 'is-weak' : ''}`;
      btn.innerHTML = `
        <span class="domain-no">${d.no}</span>
        <span class="domain-name">${escapeHtml(d.name)}</span>
        <span class="domain-pct">${pct}%</span>
        <span class="domain-bar-bg"><span class="domain-bar-fg" style="width:${pct}%"></span></span>
      `;
      btn.addEventListener('click', () => {
        playSfx('tap');
        startDrillSession('domain', d.id, 10);
        switchView('drill');
      });
      list.appendChild(btn);
    }
  }

  document.getElementById('btn-start-blitz').addEventListener('click', () => {
    playSfx('tap');
    startDrillSession('blitz', null, 10);
    switchView('drill');
  });

  document.getElementById('btn-start-weak').addEventListener('click', () => {
    playSfx('tap');
    startDrillSession('weak', null, 10);
    switchView('drill');
  });

  document.getElementById('btn-start-exam').addEventListener('click', () => {
    playSfx('tap');
    startDrillSession('exam', null, 10);
    switchView('drill');
  });

  // ============== VIEW 2: DRILL ==============
  let drillQueue = [];
  let drillIdx = 0;
  let drillMode = 'blitz';
  let drillDomain = null;
  let drillAnswered = false;
  let sessionCorrect = 0;
  let sessionWrong = [];
  let timerId = null;
  let timeLeft = 40;

  const drillStageEl = document.getElementById('drill-stage');
  const drillResultEl = document.getElementById('drill-result');
  const drillTimerEl = document.getElementById('drill-timer');
  const drillChoicesEl = document.getElementById('drill-choices');
  const drillExplainEl = document.getElementById('drill-explain');
  const btnDrillNext = document.getElementById('btn-drill-next');

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startDrillSession(mode, domainId = null, count = 10, explicitIds = null) {
    clearDrillTimer();
    drillMode = mode;
    drillDomain = domainId;
    drillIdx = 0;
    sessionCorrect = 0;
    sessionWrong = [];

    let pool = (explicitIds && explicitIds.length) || mode === 'weak' ? QUESTIONS.slice() : getLevelQuestions().slice();
    if (explicitIds && explicitIds.length) {
      const idSet = new Set(explicitIds);
      pool = pool.filter((q) => idSet.has(q.id));
      // Sort L1 first then L2 for term drill
      pool.sort((a, b) => (a.level || 1) - (b.level || 1));
    } else if (mode === 'domain' && domainId) {
      pool = pool.filter((q) => q.domain === domainId);
      const unseen = shuffle(pool.filter((q) => !state.qStats[q.id]?.attempts));
      const weak = shuffle(pool.filter((q) => state.qStats[q.id]?.weak));
      const rest = shuffle(pool.filter((q) => state.qStats[q.id]?.attempts && !state.qStats[q.id]?.weak));
      pool = [...weak, ...unseen, ...rest];
    } else if (mode === 'weak') {
      const weakIds = new Set(getWeakQuestionIds());
      pool = shuffle(pool.filter((q) => weakIds.has(q.id)));
      if (pool.length === 0) {
        pool = shuffle(QUESTIONS.filter((q) => !state.qStats[q.id]?.attempts));
        if (pool.length === 0) pool = shuffle(QUESTIONS);
        drillMode = 'blitz';
      }
    } else if (mode === 'blitz') {
      const unseen = shuffle(pool.filter((q) => !state.qStats[q.id]?.attempts));
      const weak = shuffle(pool.filter((q) => state.qStats[q.id]?.weak));
      const rest = shuffle(pool.filter((q) => state.qStats[q.id]?.attempts && !state.qStats[q.id]?.weak));
      pool = [...unseen, ...weak, ...rest];
    } else {
      pool = shuffle(pool);
    }

    drillQueue = pool.slice(0, Math.min(count, pool.length));
    drillStageEl.classList.remove('is-hidden');
    drillResultEl.classList.add('is-hidden');
    renderDrillQuestion();
  }

  function clearDrillTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function startQuestionTimer() {
    clearDrillTimer();
    if (drillMode !== 'exam') {
      drillTimerEl.classList.add('is-hidden');
      return;
    }
    timeLeft = 40;
    drillTimerEl.classList.remove('is-hidden', 'is-urgent');
    drillTimerEl.textContent = `0:${String(timeLeft).padStart(2, '0')}`;
    timerId = setInterval(() => {
      timeLeft--;
      drillTimerEl.textContent = `0:${String(Math.max(0, timeLeft)).padStart(2, '0')}`;
      if (timeLeft <= 10) drillTimerEl.classList.add('is-urgent');
      if (timeLeft <= 0) {
        clearDrillTimer();
        if (!drillAnswered) submitChoice(-1);
      }
    }, 1000);
  }

  function renderDrillQuestion() {
    const q = drillQueue[drillIdx];
    if (!q) {
      showDrillResult();
      return;
    }
    drillAnswered = false;
    const dom = DOMAINS.find((d) => d.id === q.domain);
    document.getElementById('drill-domain-tag').textContent = dom ? `分野${dom.no}：${dom.short}` : q.domain;
    const lvlTag = document.getElementById('drill-level-tag');
    const isL2 = q.level === 2;
    lvlTag.textContent = isL2 ? '★★本番' : '★基礎';
    lvlTag.className = isL2 ? 'tag-lvl-2' : 'tag-lvl-1';
    const modeLabel = drillMode === 'exam' ? '40s EXAM' : drillMode === 'weak' ? 'WEAKNESS' : drillMode === 'term' ? 'TERM' : drillMode === 'domain' ? 'DOMAIN' : 'BLITZ';
    document.getElementById('drill-mode-tag').textContent = modeLabel;
    document.getElementById('drill-progress').textContent = `Q.${String(drillIdx + 1).padStart(2, '0')} / ${String(drillQueue.length).padStart(2, '0')}`;
    document.getElementById('drill-q-watermark').textContent = `Q.${String(drillIdx + 1).padStart(2, '0')}`;
    document.getElementById('drill-topic-label').textContent = q.topic;

    const qEl = document.getElementById('drill-question-text');
    qEl.textContent = q.q;
    qEl.style.animation = 'none';
    void qEl.offsetWidth;
    qEl.style.animation = '';

    drillExplainEl.classList.add('is-hidden');
    btnDrillNext.classList.add('is-hidden');

    const keys = ['A', 'B', 'C', 'D'];
    drillChoicesEl.innerHTML = '';
    q.choices.forEach((choiceText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.dataset.idx = String(idx);
      btn.innerHTML = `
        <span class="choice-key">${keys[idx]}</span>
        <span class="choice-label">${escapeHtml(choiceText)}</span>
        <span class="choice-tag"></span>
      `;
      btn.addEventListener('click', () => submitChoice(idx));
      drillChoicesEl.appendChild(btn);
    });

    startQuestionTimer();
  }

  function submitChoice(chosenIdx) {
    if (drillAnswered) return;
    drillAnswered = true;
    clearDrillTimer();

    const q = drillQueue[drillIdx];
    const isCorrect = chosenIdx === q.answer;

    state.todayCount++;
    state.totalAnswered++;
    const prev = state.qStats[q.id] || { attempts: 0, correct: 0, weak: false };
    prev.attempts++;
    if (isCorrect) {
      prev.correct++;
      prev.weak = false;
      state.totalCorrect++;
      state.combo++;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;
      sessionCorrect++;
    } else {
      prev.weak = true;
      state.combo = 0;
      sessionWrong.push(q);
    }
    state.qStats[q.id] = prev;
    saveState();
    syncHeaderMeta();

    playSfx(isCorrect ? 'hit' : 'miss', state.combo);
    triggerHitFx(isCorrect, state.combo);

    const buttons = [...drillChoicesEl.querySelectorAll('.choice-btn')];
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const tag = btn.querySelector('.choice-tag');
      if (idx === q.answer) {
        btn.classList.add('is-correct');
        tag.textContent = 'HIT!';
      } else if (idx === chosenIdx) {
        btn.classList.add('is-wrong');
        tag.textContent = 'MISS';
      } else {
        btn.classList.add('is-dim');
      }
    });

    document.getElementById('explain-verdict').textContent = isCorrect ? 'HIT!' : (chosenIdx === -1 ? 'TIME UP' : 'MISS');
    document.getElementById('explain-keyterm').textContent = q.keyTerm;
    document.getElementById('explain-body').textContent = q.explain;

    const jumpBtn = document.getElementById('explain-term-jump');
    let matchedTermIdx = q.termId ? TERMS.findIndex((t) => t.id === q.termId) : -1;
    if (matchedTermIdx < 0) matchedTermIdx = findMatchingTermIndex(q.keyTerm, q.domain);
    if (matchedTermIdx >= 0) {
      jumpBtn.classList.remove('is-hidden');
      jumpBtn.textContent = `「${TERMS[matchedTermIdx].jp}」を見る →`;
      jumpBtn.onclick = () => {
        playSfx('tap');
        jumpToTermById(TERMS[matchedTermIdx].id);
      };
    } else {
      jumpBtn.classList.add('is-hidden');
    }

    // Extract other related terms mentioned in the question/choices/explanation
    const relatedWrap = document.getElementById('explain-related-terms');
    const fullText = `${q.q} ${q.choices.join(' ')} ${q.explain}`.toLowerCase();
    const primaryId = matchedTermIdx >= 0 ? TERMS[matchedTermIdx].id : null;
    const related = TERMS.filter((t) => {
      if (t.id === primaryId) return false;
      const name = t.jp.toLowerCase();
      if (name.length >= 2 && fullText.includes(name)) return true;
      return (t.aliases || []).some((a) => a.length >= 3 && fullText.includes(a.toLowerCase()));
    }).slice(0, 4);

    relatedWrap.innerHTML = '';
    if (related.length > 0) {
      relatedWrap.classList.remove('is-hidden');
      for (const rt of related) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'related-term-chip';
        chip.textContent = `用語：${rt.jp} →`;
        chip.addEventListener('click', () => {
          playSfx('tap');
          jumpToTermById(rt.id);
        });
        relatedWrap.appendChild(chip);
      }
    } else {
      relatedWrap.classList.add('is-hidden');
    }

    drillExplainEl.classList.remove('is-hidden');
    btnDrillNext.textContent = drillIdx + 1 >= drillQueue.length ? 'SEE RESULT →' : `NEXT QUESTION (${drillIdx + 1}/${drillQueue.length}) →`;
    btnDrillNext.classList.remove('is-hidden');

    // Keep action reachable smoothly on small screens
    setTimeout(() => {
      btnDrillNext.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  }

  btnDrillNext.addEventListener('click', () => {
    playSfx('tap');
    drillIdx++;
    if (drillIdx >= drillQueue.length) {
      showDrillResult();
    } else {
      renderDrillQuestion();
      stage.scrollTop = 0;
    }
  });

  document.getElementById('btn-drill-quit').addEventListener('click', () => {
    clearDrillTimer();
    playSfx('tap');
    switchView('home');
  });

  function showDrillResult() {
    clearDrillTimer();
    drillStageEl.classList.add('is-hidden');
    drillResultEl.classList.remove('is-hidden');
    stage.scrollTop = 0;

    const total = drillQueue.length || 1;
    const pct = Math.round((sessionCorrect / total) * 100);
    document.getElementById('res-correct').textContent = String(sessionCorrect);
    document.getElementById('res-total').textContent = String(total);

    let rank = 'RANK C — 要復習';
    let comment = '今は用語の引き出しを増やしている段階です。間違えた問題をすぐ斬り直せば一気に定着します！';
    if (pct >= 90) {
      rank = 'RANK S — 完璧';
      comment = '圧巻の切れ味！この分野の専門用語は本番でも即答レベルです。';
    } else if (pct >= 75) {
      rank = 'RANK A — 合格圏';
      comment = '本番の合格ライン超えです。落とした数問だけ対比カードで押さえれば万全。';
    } else if (pct >= 50) {
      rank = 'RANK B — あと一歩';
      comment = 'あと2〜3問で合格圏。間違えた用語を今すぐ復習して穴を塞ぎましょう。';
    }
    document.getElementById('res-rank').textContent = rank;
    document.getElementById('res-comment').textContent = comment;

    const wrongWrap = document.getElementById('res-wrong-list');
    wrongWrap.innerHTML = '';
    for (const wq of sessionWrong) {
      const div = document.createElement('div');
      div.className = 'res-wrong-item';
      div.innerHTML = `
        <div class="res-wrong-term">${escapeHtml(wq.keyTerm)}（正解：${escapeHtml(wq.choices[wq.answer])}）</div>
        <div class="res-wrong-q">${escapeHtml(wq.q)}</div>
      `;
      wrongWrap.appendChild(div);
    }

    const backTermBtn = document.getElementById('res-back-term');
    if (drillMode === 'term') {
      backTermBtn.classList.remove('is-hidden');
      backTermBtn.onclick = () => {
        playSfx('tap');
        switchView('terms');
      };
    } else {
      backTermBtn.classList.add('is-hidden');
    }

    const retryBtn = document.getElementById('res-retry-weak');
    if (sessionWrong.length > 0) {
      retryBtn.classList.remove('is-hidden');
      retryBtn.onclick = () => {
        playSfx('tap');
        startDrillSession('weak', null, sessionWrong.length, sessionWrong.map((w) => w.id));
      };
    } else {
      retryBtn.classList.add('is-hidden');
    }
  }

  document.getElementById('res-next-set').addEventListener('click', () => {
    playSfx('tap');
    startDrillSession(drillMode, drillDomain, 10);
  });

  document.getElementById('res-go-home').addEventListener('click', () => {
    playSfx('tap');
    switchView('home');
  });

  // ============== VIEW 3: TERM POSTERS ==============
  const termsSelect = document.getElementById('terms-domain-select');
  const termsWeakBtn = document.getElementById('terms-weak-filter');
  let termsDomainFilter = 'all';
  let termsWeakOnly = false;
  let termsCursor = 0;

  for (const d of DOMAINS) {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = `${d.no}. ${d.name}`;
    termsSelect.appendChild(opt);
  }

  function getFilteredTerms() {
    return TERMS.filter((t) => {
      if (termsDomainFilter !== 'all' && t.domain !== termsDomainFilter) return false;
      if (termsWeakOnly && state.termMaster[t.id] === 'ok') return false;
      return true;
    });
  }

  function renderTermPoster() {
    const list = getFilteredTerms();
    if (list.length === 0) {
      document.getElementById('term-counter').textContent = 'TERM 0 / 0';
      document.getElementById('term-typo-a').textContent = '全';
      document.getElementById('term-typo-b').textContent = '制覇';
      document.getElementById('term-en').textContent = 'ALL MASTERED';
      const typeEl = document.getElementById('term-name-type');
      typeEl.textContent = '完了';
      typeEl.dataset.type = '日本語そのまま';
      document.getElementById('term-jp').textContent = '該当する「あやしい」用語はありません';
      document.getElementById('term-hook-band').classList.add('is-hidden');
      document.getElementById('term-oneline').textContent = 'フィルタを解除するか、別分野を選んでください。';
      document.getElementById('term-vs-name').textContent = '—';
      document.getElementById('term-vs-desc').textContent = 'すばらしい進捗です！';
      return;
    }

    if (termsCursor >= list.length) termsCursor = 0;
    if (termsCursor < 0) termsCursor = list.length - 1;

    const t = list[termsCursor];
    const dom = DOMAINS.find((d) => d.id === t.domain);
    document.getElementById('term-domain-badge').textContent = dom ? `分野${dom.no}：${dom.short}` : t.domain;
    const statusMark = state.termMaster[t.id] === 'ok' ? ' ✓' : state.termMaster[t.id] === 'again' ? ' ★要復習' : '';
    document.getElementById('term-counter').textContent = `TERM ${String(termsCursor + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}${statusMark}`;

    const ta = document.getElementById('term-typo-a');
    const tb = document.getElementById('term-typo-b');
    ta.textContent = t.typoA;
    tb.textContent = t.typoB;
    // Adjust giant font size for longer strings
    const maxLen = Math.max(t.typoA.length, t.typoB.length);
    const size = maxLen >= 7 ? '38px' : maxLen >= 5 ? '48px' : '56px';
    ta.style.fontSize = size;
    tb.style.fontSize = size;
    ta.style.animation = 'none';
    tb.style.animation = 'none';
    void ta.offsetWidth;
    ta.style.animation = '';
    tb.style.animation = '';

    document.getElementById('term-en').textContent = t.en;
    const typeEl = document.getElementById('term-name-type');
    const nameType = t.nameType || '用語';
    typeEl.textContent = nameType;
    typeEl.dataset.type = nameType;
    document.getElementById('term-jp').textContent = t.jp;
    const hookBand = document.getElementById('term-hook-band');
    const hookEl = document.getElementById('term-hook');
    if (t.hook) {
      hookBand.classList.remove('is-hidden');
      hookEl.textContent = t.hook;
    } else {
      hookBand.classList.add('is-hidden');
      hookEl.textContent = '';
    }
    document.getElementById('term-oneline').textContent = t.oneLine;
    document.getElementById('term-vs-name').textContent = t.vsTerm;
    document.getElementById('term-vs-desc').textContent = t.vsDesc;

    const termQs = QUESTIONS.filter((q) => q.termId === t.id);
    const drillBtn = document.getElementById('term-btn-drill');
    const drillLabel = document.getElementById('term-drill-label');
    if (termQs.length > 0) {
      drillBtn.classList.remove('is-hidden');
      drillLabel.textContent = `この用語の練習問題を斬る（${termQs.length}問） →`;
      drillBtn.onclick = () => {
        playSfx('tap');
        startDrillSession('term', null, termQs.length, termQs.map((q) => q.id));
        switchView('drill');
      };
    } else {
      drillBtn.classList.add('is-hidden');
    }
  }

  function findMatchingTermIndex(keyTerm, domainId) {
    if (!keyTerm) return -1;
    const needle = keyTerm.toLowerCase();
    let idx = TERMS.findIndex((t) => t.domain === domainId && (t.jp.toLowerCase().includes(needle) || needle.includes(t.jp.toLowerCase())));
    if (idx < 0) {
      idx = TERMS.findIndex((t) => t.jp.toLowerCase().includes(needle) || t.aliases.some((a) => a.toLowerCase() === needle));
    }
    return idx;
  }

  function jumpToTermById(termId) {
    termsDomainFilter = 'all';
    termsWeakOnly = false;
    termsSelect.value = 'all';
    termsWeakBtn.setAttribute('aria-pressed', 'false');
    const list = getFilteredTerms();
    const pos = list.findIndex((t) => t.id === termId);
    termsCursor = pos >= 0 ? pos : 0;
    switchView('terms');
  }

  termsSelect.addEventListener('change', () => {
    termsDomainFilter = termsSelect.value;
    termsCursor = 0;
    renderTermPoster();
  });

  termsWeakBtn.addEventListener('click', () => {
    termsWeakOnly = !termsWeakOnly;
    termsWeakBtn.setAttribute('aria-pressed', String(termsWeakOnly));
    termsCursor = 0;
    playSfx('tap');
    renderTermPoster();
  });

  document.getElementById('term-btn-again').addEventListener('click', () => {
    const list = getFilteredTerms();
    if (!list.length) return;
    state.termMaster[list[termsCursor].id] = 'again';
    saveState();
    playSfx('miss');
    termsCursor = (termsCursor + 1) % list.length;
    renderTermPoster();
  });

  document.getElementById('term-btn-master').addEventListener('click', () => {
    const list = getFilteredTerms();
    if (!list.length) return;
    state.termMaster[list[termsCursor].id] = 'ok';
    saveState();
    playSfx('hit', 2);
    if (!termsWeakOnly) termsCursor = (termsCursor + 1) % list.length;
    renderTermPoster();
  });

  document.getElementById('term-prev').addEventListener('click', () => {
    playSfx('tap');
    termsCursor--;
    renderTermPoster();
  });

  document.getElementById('term-next').addEventListener('click', () => {
    playSfx('tap');
    termsCursor++;
    renderTermPoster();
  });

  // ============== VIEW 4: FAST INDEX CHEATSHEET ==============
  const indexInput = document.getElementById('index-search-input');
  const indexClear = document.getElementById('index-clear-btn');
  const indexChipsWrap = document.getElementById('index-domain-chips');
  const indexHitCount = document.getElementById('index-hit-count');
  const indexResults = document.getElementById('index-results');
  let indexDomainFilter = 'all';

  function buildIndexChips() {
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'chip-btn is-active';
    allBtn.textContent = 'すべて';
    allBtn.dataset.dom = 'all';
    indexChipsWrap.appendChild(allBtn);

    for (const d of DOMAINS) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip-btn';
      b.textContent = `${d.no} ${d.short}`;
      b.dataset.dom = d.id;
      indexChipsWrap.appendChild(b);
    }

    indexChipsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.chip-btn');
      if (!btn) return;
      indexDomainFilter = btn.dataset.dom;
      indexChipsWrap.querySelectorAll('.chip-btn').forEach((c) => c.classList.toggle('is-active', c === btn));
      playSfx('tap');
      renderIndex();
    });
  }
  buildIndexChips();

  function renderIndex() {
    const rawQ = indexInput.value.trim().toLowerCase();
    indexClear.classList.toggle('is-hidden', rawQ.length === 0);

    const hits = TERMS.filter((t) => {
      if (indexDomainFilter !== 'all' && t.domain !== indexDomainFilter) return false;
      if (!rawQ) return true;
      const hay = [t.jp, t.en, t.typoA + t.typoB, ...(t.aliases || []), t.nameType || '', t.hook || '', t.oneLine, t.vsTerm, t.vsDesc].join(' ').toLowerCase();
      return rawQ.split(/\s+/).every((part) => hay.includes(part));
    });

    indexHitCount.textContent = `${hits.length} HITS`;
    const slice = rawQ || indexDomainFilter !== 'all' ? hits : hits.slice(0, 60);

    indexResults.innerHTML = '';
    if (hits.length === 0) {
      indexResults.innerHTML = '<div class="index-entry"><div class="index-entry-jp">見つかりません</div><p class="index-entry-desc">別のキーワード（英語略称やひらがな・カタカナ）で試してください。</p></div>';
      return;
    }

    const frag = document.createDocumentFragment();
    for (const t of slice) {
      const dom = DOMAINS.find((d) => d.id === t.domain);
      const art = document.createElement('article');
      art.className = 'index-entry';
      const hookHtml = t.hook
        ? `<div class="index-entry-hook"><span class="index-entry-type" data-type="${escapeHtml(t.nameType || '')}">${escapeHtml(t.nameType || 'カギ')}</span>${escapeHtml(t.hook)}</div>`
        : '';
      art.innerHTML = `
        <div class="index-entry-en">${escapeHtml(t.en)}</div>
        <div class="index-entry-head">
          <div class="index-entry-jp">${escapeHtml(t.jp)}</div>
          <div class="index-entry-dom">${dom ? `${dom.no} ${escapeHtml(dom.short)}` : ''}</div>
        </div>
        ${hookHtml}
        <p class="index-entry-desc">${escapeHtml(t.oneLine)}</p>
        <div class="index-entry-vs">VS ${escapeHtml(t.vsTerm)}：${escapeHtml(t.vsDesc)}</div>
      `;
      frag.appendChild(art);
    }
    indexResults.appendChild(frag);
  }

  indexInput.addEventListener('input', renderIndex);
  indexClear.addEventListener('click', () => {
    indexInput.value = '';
    renderIndex();
    indexInput.focus();
  });

  // ============== KEYBOARD SHORTCUTS (PC) ==============
  window.addEventListener('keydown', (e) => {
    if (!state.unlocked) {
      if (/^[0-9]$/.test(e.key)) handlePinDigit(e.key);
      else if (e.key === 'Backspace') {
        pinInput = pinInput.slice(0, -1);
        renderPinDots();
      }
      return;
    }
    if (activeView === 'drill' && !drillResultEl.classList.contains('is-hidden')) return;
    if (activeView === 'drill') {
      if (['1', '2', '3', '4'].includes(e.key) && !drillAnswered) {
        submitChoice(Number(e.key) - 1);
      } else if ((e.key === 'Enter' || e.key === ' ') && drillAnswered) {
        e.preventDefault();
        btnDrillNext.click();
      }
    }
  });

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  if (state.unlocked) {
    unlockApp();
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
