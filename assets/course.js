(function () {
  'use strict';

  const C = window.COURSE_DATA;
  const main = document.getElementById('courseMain');
  const sidebar = document.getElementById('courseSidebar');
  const teacherBtn = document.getElementById('teacherToggle');
  if (!C) { main.textContent = '课程数据未加载。'; return; }

  const KEY = 'gewu-course-state-v2';
  const lessons = C.lessons;
  const lessonById = {};
  const questionById = {};
  const paperById = {};
  C.lessons.forEach(l => { lessonById[l.id] = l; });
  C.questions.forEach(q => { questionById[q.id] = q; });
  C.papers.forEach(p => { paperById[p.id] = p; });

  const KIND = { single: '单选', multiple: '多选', truefalse: '判断' };
  const DIFF = { 1: '基础', 2: '进阶', 3: '挑战' };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = prefix => `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const fmtDate = ts => new Date(ts).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  const fmtClock = ms => {
    const total = Math.max(0, Math.ceil(ms / 1000));
    return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
  };
  const lessonTitle = id => (lessonById[id] ? lessonById[id].title : id);
  const lessonIndex = id => lessons.findIndex(l => l.id === id);

  function freshState() {
    return {
      schema: 2,
      attempts: [],
      sessions: [],
      mistakes: {},
      events: [],
      settings: { teacher: false },
      labs: {},
      lastLesson: null
    };
  }

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!parsed || parsed.schema !== 2) return freshState();
      const base = freshState();
      return Object.assign(base, parsed, { settings: Object.assign(base.settings, parsed.settings || {}) });
    } catch (_) { return freshState(); }
  }

  let state = loadState();
  const labs = window.createClassLabs(window.CLASS_LABS, lessons, id => {
    if (!state.labs[id]) {
      state.labs[id] = true;
      save();
    }
  });
  let timerId = null;
  let bankFilters = { lesson: 'all', kind: 'all', difficulty: 'all', pool: 'all', count: '10' };

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) { /* 本地存储不可用时静默降级 */ }
  }

  function applyTeacher() {
    document.body.classList.toggle('teacher-on', !!state.settings.teacher);
    if (teacherBtn) {
      teacherBtn.textContent = state.settings.teacher ? '关闭教师备课模式' : '教师备课模式';
      teacherBtn.setAttribute('aria-pressed', String(!!state.settings.teacher));
    }
  }

  /* ---------- 学情 ---------- */
  function masteryOf(lessonId) {
    const ev = state.events.filter(e => e.lessonId === lessonId).slice(-5);
    const n = ev.length;
    const correct = ev.filter(e => e.correct).length;
    const acc = n ? correct / n : 0;
    const hard = ev.some(e => e.correct && e.difficulty >= 2);
    const hints = ev.reduce((sum, e) => sum + (e.hints || 0), 0);
    const mastered = n >= 3 && acc >= 0.8 && hard && hints <= 1;
    let label = '未开始', cls = 'muted';
    if (n) { label = '观察中'; cls = 'muted'; }
    if (n >= 3 && !mastered) { label = '继续练习'; cls = 'warn'; }
    if (mastered) { label = '已掌握'; cls = 'good'; }
    return { n, acc, hard, hints, mastered, label, cls };
  }

  function questionStatus(qid) {
    const ev = [...state.events].reverse().find(e => e.qid === qid);
    if (!ev) return { cls: 'muted', text: '未作答' };
    return ev.correct ? { cls: 'good', text: '最近答对' } : { cls: 'warn', text: '最近答错' };
  }

  function unresolvedMistakes() {
    return Object.keys(state.mistakes)
      .filter(id => state.mistakes[id] && !state.mistakes[id].resolved && questionById[id])
      .map(id => ({ q: questionById[id], m: state.mistakes[id] }))
      .sort((a, b) => b.m.lastAt - a.m.lastAt);
  }

  function overallStats() {
    const events = state.events;
    const correct = events.filter(e => e.correct).length;
    return {
      answered: events.length,
      accuracy: events.length ? Math.round(correct / events.length * 100) : 0,
      mastered: lessons.filter(l => masteryOf(l.id).mastered).length,
      mistakes: unresolvedMistakes().length
    };
  }

  function registerResult(q, correct, hints, mode, blank) {
    state.events.push({
      at: Date.now(), qid: q.id, lessonId: q.lessonId, correct,
      difficulty: q.difficulty, hints: hints || 0, mode: mode || 'practice'
    });
    if (state.events.length > 400) state.events = state.events.slice(-400);
    if (!correct) {
      const prev = state.mistakes[q.id];
      state.mistakes[q.id] = {
        count: (prev ? prev.count : 0) + 1,
        lastAt: Date.now(),
        resolved: false,
        blank: !!blank,
        lastMode: mode || 'practice'
      };
    } else {
      const prev = state.mistakes[q.id];
      if (prev && !prev.resolved) { prev.resolved = true; prev.resolvedAt = Date.now(); }
    }
    save();
  }

  /* ---------- 内容投影 ---------- */
  function answerText(qid, ids, options) {
    const list = options || (questionById[qid] ? questionById[qid].options : []);
    if (!ids || !ids.length) return '未作答';
    return ids.map(id => {
      const opt = list.find(o => o.id === id);
      return opt ? `${opt.id}. ${opt.text}` : id;
    }).join('；');
  }

  function paperPoints(paper) { return paper.items.reduce((sum, it) => sum + it.points, 0); }

  function paperProgress(paperId) {
    const list = state.attempts.filter(a => a.paperId === paperId && a.status === 'submitted' && a.result);
    const best = list.slice().sort((a, b) => b.result.percent - a.result.percent)[0] || null;
    const latest = list.slice().sort((a, b) => b.submittedAt - a.submittedAt)[0] || null;
    const inProgress = state.attempts.find(a => a.paperId === paperId && a.status === 'in_progress') || null;
    return { best, latest, inProgress, count: list.length };
  }

  function continueLesson() {
    if (state.lastLesson && lessonById[state.lastLesson]) return lessonById[state.lastLesson];
    const fresh = lessons.find(l => !masteryOf(l.id).mastered);
    return fresh || lessons[0];
  }

  /* ---------- 作答与判分 ---------- */
  function keyMatches(key, chosen) {
    const expected = (key || []).slice().sort();
    const selected = (chosen || []).slice().sort();
    return selected.length === expected.length && selected.every((v, i) => v === expected[i]);
  }

  function isCorrect(q, chosen) {
    return keyMatches(q.answerKey.correctOptionIds, chosen);
  }

  function startExam(paperId) {
    const paper = paperById[paperId];
    if (!paper) return null;
    const now = Date.now();
    const grading = {};
    const items = paper.items.map(it => {
      const q = questionById[it.questionId];
      grading[q.id] = {
        answerKey: q.answerKey.correctOptionIds.slice(),
        explanation: q.explanation,
        errorTag: q.errorTag,
        version: q.version
      };
      return {
        qid: q.id,
        version: q.version,
        points: it.points,
        kind: q.kind,
        stem: q.stem,
        options: q.options.map(o => ({ id: o.id, text: o.text })),
        difficulty: q.difficulty,
        lessonId: q.lessonId
      };
    });
    const attempt = {
      id: uid('a'),
      mode: 'exam',
      paperId,
      paperTitle: paper.title,
      snapshot: {
        items,
        grading,
        durationMin: paper.durationMin,
        passScore: paper.passScore,
        partialCredit: paper.partialCredit
      },
      answers: {},
      startedAt: now,
      deadline: now + paper.durationMin * 60000,
      lastSavedAt: now,
      status: 'in_progress',
      submittedAt: null,
      autoSubmitted: false,
      result: null
    };
    state.attempts.push(attempt);
    save();
    return attempt;
  }

  function gradeAttempt(attempt) {
    let score = 0, max = 0, correctCount = 0;
    const items = attempt.snapshot.items.map(it => {
      const q = questionById[it.qid];
      const grading = (attempt.snapshot.grading && attempt.snapshot.grading[it.qid]) || {
        answerKey: q.answerKey.correctOptionIds, explanation: q.explanation, errorTag: q.errorTag, version: q.version
      };
      const chosen = (attempt.answers[it.qid] || []).slice();
      const correct = keyMatches(grading.answerKey, chosen);
      const pointsAwarded = correct ? it.points : 0;
      score += pointsAwarded;
      max += it.points;
      if (correct) correctCount += 1;
      return {
        qid: it.qid, correct, chosen, blank: chosen.length === 0,
        points: it.points, pointsAwarded,
        answerKey: grading.answerKey.slice(),
        kind: q.kind, stem: it.stem, options: it.options,
        explanation: grading.explanation, errorTag: grading.errorTag,
        lessonId: q.lessonId, difficulty: q.difficulty, version: grading.version
      };
    });
    const percent = max ? Math.round(score / max * 100) : 0;
    return {
      score, max, percent, correctCount, total: items.length,
      passed: percent >= attempt.snapshot.passScore,
      passScore: attempt.snapshot.passScore,
      items
    };
  }

  function submitAttempt(id, auto) {
    const attempt = state.attempts.find(a => a.id === id);
    if (!attempt || attempt.status !== 'in_progress') return attempt;
    const result = gradeAttempt(attempt);
    attempt.status = 'submitted';
    attempt.submittedAt = Date.now();
    attempt.autoSubmitted = !!auto;
    attempt.result = result;
    result.items.forEach(it => {
      const q = questionById[it.qid];
      if (q) registerResult(q, it.correct, 0, 'exam', it.blank);
    });
    save();
    return attempt;
  }

  function createPractice(title, questionIds, source) {
    const ids = [...new Set(questionIds)].filter(id => questionById[id]);
    if (!ids.length) return null;
    const session = {
      id: uid('p'),
      mode: 'practice',
      title,
      questionIds: ids,
      answers: {},
      checked: {},
      hints: {},
      startedAt: Date.now(),
      completedAt: null,
      status: 'in_progress',
      source: source || ''
    };
    state.sessions.push(session);
    save();
    return session;
  }

  function checkPracticeQuestion(session, qid) {
    if (!session || session.status !== 'in_progress' || session.checked[qid]) return;
    const chosen = session.answers[qid] || [];
    if (!chosen.length) { window.alert('请先选择答案，再检查。'); return; }
    const q = questionById[qid];
    const correct = isCorrect(q, chosen);
    session.checked[qid] = { correct, chosen: chosen.slice(), at: Date.now() };
    registerResult(q, correct, session.hints[qid] || 0, 'practice', false);
    save();
  }

  /* ---------- 路由 ---------- */
  function parseHash() {
    return location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  }

  function nav(path) { location.hash = '#/' + path; }

  function render() {
    if (timerId) { clearInterval(timerId); timerId = null; }
    const parts = parseHash();
    const page = parts[0] || 'overview';
    let active = page;
    if (page === 'learn') active = parts[1];
    if (page === 'attempt' || page === 'result') active = 'exam';
    if (page === 'practice') active = 'bank';
    labs.leave(page === 'lab');
    applyTeacher();
    renderSidebar(active);
    main.innerHTML = viewFor(page, parts);
    const title = main.querySelector("h1")?.textContent;
    document.title = (title && title !== C.title ? title + " · " : "") + C.title + " · 格物草本网";
    window.scrollTo(0, 0);
    afterRender(page, parts);
  }

  function viewFor(page, parts) {
    switch (page) {
      case 'lab': return labs.view(parts[1], state.settings.teacher);
      case 'learn': {
        const lesson = lessonById[parts[1]];
        return lesson ? viewLesson(lesson) : notFound('没有找到这个知识点。');
      }
      case 'bank': return viewBank();
      case 'practice': {
        const session = state.sessions.find(s => s.id === parts[1]);
        return session ? viewPractice(session) : notFound('没有找到这次专项训练。');
      }
      case 'exam': {
        const paper = paperById[parts[1]];
        return paper ? viewExamIntro(paper) : viewExamList();
      }
      case 'attempt': {
        const attempt = state.attempts.find(a => a.id === parts[1]);
        return attempt ? viewAttempt(attempt) : notFound('没有找到这次作答记录。');
      }
      case 'result': {
        const attempt = state.attempts.find(a => a.id === parts[1]);
        return attempt && attempt.status === 'submitted' ? viewResult(attempt) : notFound('这次作答尚未交卷。');
      }
      case 'mistakes': return viewMistakes();
      case 'record': return viewRecord();
      case 'teacher': return viewTeacher();
      default: return viewOverview();
    }
  }

  function afterRender(page, parts) {
    if (page === 'lab') labs.enter();
    if (page === 'learn' && lessonById[parts[1]]) {
      state.lastLesson = parts[1];
      save();
    }
    if (page === 'attempt') {
      const attempt = state.attempts.find(a => a.id === parts[1]);
      if (attempt && attempt.status === 'in_progress') startTimer(attempt);
    }
  }

  function notFound(message) {
    return `<div class="panel empty-panel"><h1>找不到页面</h1><p>${esc(message)}</p><a class="btn" href="#/overview">回到学习总览</a></div>`;
  }

  /* ---------- 左侧目录 ---------- */
  function renderSidebar(active) {
    const stat = overallStats();
    const modules = C.modules.map(module => {
      const items = module.lessons.map(id => {
        const lesson = lessonById[id];
        const m = masteryOf(id);
        return `<a href="#/learn/${id}" class="side-lesson ${active === id ? 'active' : ''}" title="${esc(lesson.title)} · ${m.label}">
          <span>${esc(lesson.title)}</span><em class="side-badge ${m.cls}" aria-label="${m.label}"></em></a>`;
      }).join('');
      return `<div class="side-block"><h3>${esc(module.title)}</h3>${items}</div>`;
    }).join('');

    sidebar.innerHTML = `<nav aria-label="课堂目录">
      <a class="side-home ${active === 'overview' ? 'active' : ''}" href="#/overview">学习总览</a>
      ${modules}
      <div class="side-block side-tools">
        <h3>训练与考试</h3>
        <a href="#/bank" class="${active === 'bank' ? 'active' : ''}">题库专项<span class="side-count">${C.questions.length}</span></a>
        <a href="#/exam" class="${active === 'exam' ? 'active' : ''}">整卷考试<span class="side-count">${C.papers.length}</span></a>
        <a href="#/mistakes" class="${active === 'mistakes' ? 'active' : ''}">错题本<span class="side-count ${stat.mistakes ? 'hot' : ''}">${stat.mistakes}</span></a>
        <a href="#/record" class="${active === 'record' ? 'active' : ''}">学习档案</a>
        ${state.settings.teacher ? `<a href="#/teacher" class="${active === 'teacher' ? 'active' : ''}">教师工作台</a>` : ''}
      </div>
      <div class="side-progress">
        <strong>${stat.mastered} / ${lessons.length}</strong>
        <span>已掌握</span>
        <div class="mastery-bar"><span style="width:${Math.round(stat.mastered / lessons.length * 100)}%"></span></div>
        <small>已作答 ${stat.answered} 题 · 正确率 ${stat.accuracy}%</small>
      </div>
    </nav>`;
  }

  /* ---------- 总览 ---------- */
  function viewOverview() {
    const stat = overallStats();
    const next = continueLesson();
    const lessonCards = C.modules.map(module => {
      const cards = module.lessons.map(id => {
        const lesson = lessonById[id];
        const m = masteryOf(id);
        return `<a class="lesson-card" href="#/learn/${id}">
          <div class="lesson-card-top"><span>第 ${lessonIndex(id) + 1} 课 · ${lesson.minutes} 分钟</span>${m.n ? `<em class="pill ${m.cls}">${m.label}</em>` : ''}</div>
          <h3>${esc(lesson.title)}</h3>
          <p>${esc(lesson.short)}</p>
          ${m.n ? `<div class="mastery-bar small"><span style="width:${Math.round(m.acc * 100)}%"></span></div>` : ''}

        </a>`;
      }).join('');
      return `<div class="module-row"><h3 class="module-title">${esc(module.title)}</h3><div class="lesson-grid">${cards}</div></div>`;
    }).join('');

    return `<div class="page-hero">
        <span aria-hidden="true" class="spot spot-books"></span>
        <h1>${esc(C.title)}</h1>

        <div class="hero-actions">
          <a class="btn" href="#/learn/${next.id}">${stat.answered?"继续":"开始"} · ${esc(next.title)}</a>
          <a class="btn ghost" href="#/lab/herbs">互动实验</a>
          <a class="btn ghost" href="#/exam/diagnostic">入门测验</a>
          <a class="btn ghost" href="#/bank">题库</a>
        </div>
      </div>

      ${stat.answered ? `<div class="stat-grid">
        <div class="stat-card"><strong>${stat.mastered}/${lessons.length}</strong><span>已掌握</span></div>
        <div class="stat-card"><strong>${stat.answered}</strong><span>作答次数</span></div>
        <div class="stat-card"><strong>${stat.accuracy}%</strong><span>累计正确率</span></div>
        <div class="stat-card"><strong>${stat.mistakes}</strong><span>待复习错题</span></div>
      </div>` : ''}

      ${state.settings.teacher ? '<div class="lab-teacher-link"><a class="btn" href="#/teacher">教师工作台 →</a></div>' : ''}
      <section class="panel">
        <div class="panel-head"><div><h2>课程目录</h2></div><a class="text-link" href="#/record">学习档案 →</a></div>
        ${lessonCards}
      </section>

      <section class="panel">
        <div class="panel-head"><div><h2>整卷考试</h2></div><a class="text-link" href="#/exam">全部试卷 →</a></div>
        <div class="paper-grid">${C.papers.map(paperCard).join('')}</div>
      </section>

      ${labs.index(state.settings.teacher ? {} : state.labs)}
      <p class="source-note">${esc(C.sourceNote)} 本课程用于教学演示，不构成诊疗或处方。</p>`;
  }

  function paperCard(paper) {
    const progress = paperProgress(paper.id);
    let status = '<span class="pill muted">未开始</span>';
    if (progress.inProgress) status = '<span class="pill warn">进行中</span>';
    else if (progress.best) status = `<span class="pill ${progress.best.result.passed ? 'good' : 'warn'}">最佳 ${progress.best.result.percent}%</span>`;
    const action = progress.inProgress
      ? `<button class="btn sm" data-action="start-paper" data-paper="${paper.id}">继续答题</button>`
      : `<a class="btn sm" href="#/exam/${paper.id}">查看并开始</a>`;
    return `<article class="paper-card">
      <div class="paper-meta">${paper.items.length} 题 · ${paper.durationMin} 分钟 · ${paperPoints(paper)} 分</div>
      <h3>${esc(paper.title)}</h3>
      <p>${esc(paper.subtitle)}</p>
      <div class="paper-status">${status}${progress.count ? `<span class="paper-times">已考 ${progress.count} 次</span>` : ''}</div>
      <div class="paper-actions">${action}${progress.latest ? `<a class="text-link" href="#/result/${progress.latest.id}">最近成绩</a>` : ''}</div>
    </article>`;
  }

  /* ---------- 教学卡 ---------- */
  main.addEventListener('click',e=>{
    const b=e.target.closest('[data-read]');
    if(!b) return;
    const target=document.getElementById(b.dataset.read);
    target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  });
  function viewLesson(lesson) {
    const m = masteryOf(lesson.id);
    const index = lessonIndex(lesson.id);
    const prereq = lesson.prerequisites;
    const prereqLesson = prereq.lessonId ? lessonById[prereq.lessonId] : null;
    const practiceQuestions = lesson.practice.map(id => questionById[id]).filter(Boolean);

    return `<div class="breadcrumb"><a href="#/overview">学习总览</a><span>/</span><span>${esc(lesson.title)}</span></div>
      <article class="lesson-page">
        <header class="lesson-head">
          <div class="eyebrow">第 ${index + 1} 课 · ${lesson.minutes} 分钟</div>
          <h1>${esc(lesson.title)}</h1>
          <p class="lead">${esc(lesson.short)}</p>
          <div class="meta-row">
            <span class="pill ${m.cls}">${m.label}</span>
            ${m.n ? `<span>最近 ${m.n} 次 · 正确率 ${Math.round(m.acc * 100)}% · 提示 ${m.hints} 次</span>` : ""}
            ${state.settings.teacher ? '<span class="pill gold">教师模式已开启</span>' : ''}
          </div>
          <div class="hero-actions">
            <button class="btn" data-action="start-lesson-practice" data-lesson="${lesson.id}">开始本课独立练习（${practiceQuestions.length} 题）</button>
            <a class="btn ghost" href="#/lab/${lesson.id}">随课推演 · ${window.CLASS_LABS.items.find(x=>x.id===lesson.id).title}</a>
            <a class="btn ghost" href="#/bank">到题库筛选</a>
          </div>
        </header>

        <nav class="lesson-jump" aria-label="本课目录">
          <button data-read="concepts">讲解</button><button data-read="example">例题</button>
          <button data-read="work">练习</button><button data-read="mistakes">易错点</button>
          <button data-read="references">出处</button>
        </nav>
        <details class="lesson-plan"><summary>学习目标</summary>
          <ul class="goal-list">${lesson.goals.map(g => `<li>${esc(g)}</li>`).join('')}</ul>
        </details>
        ${prereqLesson ? `<div class="prereq-box">
          <a href="#/learn/${prereqLesson.id}">回顾 · ${esc(prereqLesson.title)}</a>
          <button class="btn sm ghost" data-action="start-prereq" data-lesson="${lesson.id}">课前自测（${prereq.questionIds.length} 题）</button>
        </div>` : ''}
        <section class="lesson-block" id="concepts">
          <h2>概念讲解</h2>
          <div class="concept-grid">${lesson.concepts.map(c => `<article class="concept-card">
            <h3>${esc(c.heading)}</h3>
            <p>${esc(c.text)}</p>
            <div class="misconception"><strong>辨析</strong>${esc(c.misconception)}</div>
          </article>`).join('')}</div>
        </section>

        <section class="lesson-block" id="example">
          <h2>例题</h2>
          <div class="example-box">
            <h3>${esc(lesson.example.title)}</h3>
            <p class="example-stem">${esc(lesson.example.stem)}</p>
            <details class="reasoning"><summary>解题过程</summary><ol class="step-list">${lesson.example.steps.map((s, i) => `<li><span class="step-label">${esc(s.label)}</span><p>${esc(s.text)}</p></li>`).join('')}</ol>
            <div class="takeaway"><strong>小结</strong>${esc(lesson.example.takeaway)}</div></details>
          </div>
        </section>

        <section class="lesson-block">
          <h2>变式练习</h2>
          <div class="variant-box">
            <p class="example-stem">${esc(lesson.variant.stem)}</p>
            <p>${esc(lesson.variant.prompt)}</p>
            <details class="reasoning"><summary>提示</summary><p>${esc(lesson.variant.note)}</p></details>
          </div>
        </section>

        <section class="lesson-block" id="work">
          <div class="block-head"><h2>独立练习</h2><button class="btn sm" data-action="start-lesson-practice" data-lesson="${lesson.id}">开始练习</button></div>
          <p>提示次数会计入掌握度。</p>
          <div class="q-list">${practiceQuestions.map((q, i) => `<div class="q-row">
            <div class="q-row-main"><div class="q-meta"><span>第 ${i + 1} 题</span><span>${KIND[q.kind]}</span><span>${DIFF[q.difficulty]}</span></div><p class="q-stem">${esc(q.stem)}</p></div>

          </div>`).join('')}</div>
        </section>

        <section class="lesson-block" id="mistakes">
          <h2>常见错误</h2>
          <table class="data-table"><thead><tr><th>错误表现</th><th>错因</th><th>纠正</th></tr></thead><tbody>
            ${lesson.commonErrors.map(e => `<tr><td>${esc(e.sign)}</td><td>${esc(e.cause)}</td><td>${esc(e.fix)}</td></tr>`).join('')}
          </tbody></table>
        </section>

        <section class="lesson-block">
          <h2>掌握标准</h2>
          <div class="mastery-box">
            <div class="mastery-box-top"><strong>${esc(lesson.masteryStandard)}</strong><span class="pill ${m.cls}">${m.label}</span></div>
            <div class="mastery-bar"><span style="width:${Math.round(m.acc * 100)}%"></span></div>
            <p class="muted-text">${esc(C.masteryRule)}</p>
          </div>
        </section>

        ${state.settings.teacher ? `<section class="lesson-block teacher-note"><h2>备课要点</h2><p>${esc(lesson.teacherNote)}</p><p class="muted-text">参考章节：${esc(lesson.source)}。课堂示例为教学模拟，不用于真实动物诊断。</p></section>${papers(lesson.id)}` : ''}

        <footer class="lesson-footer">
          ${index > 0 ? `<a class="btn sm ghost" href="#/learn/${lessons[index - 1].id}">← ${esc(lessons[index - 1].title)}</a>` : '<span></span>'}
          ${index < lessons.length - 1 ? `<a class="btn sm" href="#/learn/${lessons[index + 1].id}">下一课：${esc(lessons[index + 1].title)} →</a>` : '<a class="btn sm" href="#/exam/final">进入结课综合卷 →</a>'}
        </footer>
        <section id="references" class="source-note">
          <h2>参考章节</h2>
          <p>刘钟杰、许剑琴主编《中兽医学》第四版 · ${esc(lesson.source.replaceAll('；',' · '))}</p>
          <p>本站编写的例题仅供练习，不作诊疗依据。</p>
          <a href="index.html#/${['intro','sizhen'].includes(lesson.id)?'symptoms':lesson.id==='safety'?'calculator':'theory'}">${['intro','sizhen'].includes(lesson.id)?'试着写一份观察记录':lesson.id==='safety'?'查食材成分与原始数据':'阅读食养导论'} →</a>
        </section>
      </article>`;
  }

  /* ---------- 题库 ---------- */
  function bankList() {
    return C.questions.filter(q => {
      if (bankFilters.lesson !== 'all' && q.lessonId !== bankFilters.lesson) return false;
      if (bankFilters.kind !== 'all' && q.kind !== bankFilters.kind) return false;
      if (bankFilters.difficulty !== 'all' && String(q.difficulty) !== bankFilters.difficulty) return false;
      const evs = state.events.filter(e => e.qid === q.id);
      if (bankFilters.pool === 'unseen' && evs.length) return false;
      if (bankFilters.pool === 'done' && !evs.length) return false;
      if (bankFilters.pool === 'wrong') {
        const m = state.mistakes[q.id];
        if (!m || m.resolved) return false;
      }
      return true;
    });
  }

  function selectOptions(values, current) {
    return values.map(([value, label]) => `<option value="${value}" ${String(current) === String(value) ? 'selected' : ''}>${esc(label)}</option>`).join('');
  }

  function viewBank() {
    const list = bankList();
    return `<div class="page-head">
      <h1>题库与专项训练</h1>
      <p class="lead">练习成绩和考试成绩分开记录。</p>
    </div>
    <section class="panel">
      <div class="bank-filters">
        <label class="field"><span>知识点</span><select data-filter="lesson">${selectOptions([['all', '全部知识点']].concat(lessons.map(l => [l.id, l.title])), bankFilters.lesson)}</select></label>
        <label class="field"><span>题型</span><select data-filter="kind">${selectOptions([['all', '全部题型'], ['single', '单选'], ['multiple', '多选'], ['truefalse', '判断']], bankFilters.kind)}</select></label>
        <label class="field"><span>难度</span><select data-filter="difficulty">${selectOptions([['all', '全部难度'], ['1', '基础'], ['2', '进阶'], ['3', '挑战']], bankFilters.difficulty)}</select></label>
        <label class="field"><span>作答状态</span><select data-filter="pool">${selectOptions([['all', '全部题目'], ['unseen', '未作答'], ['wrong', '待复习错题'], ['done', '已作答']], bankFilters.pool)}</select></label>
        <label class="field"><span>训练题数</span><select data-filter="count">${selectOptions([['5', '5 题'], ['10', '10 题'], ['15', '15 题'], ['all', '全部']], bankFilters.count)}</select></label>
        <button class="btn" data-action="start-bank">按筛选开始训练</button>
      </div>
      <div class="bank-toolbar">
        <span>当前筛选：<strong id="bankCount">${list.length}</strong> 题 / 题库共 ${C.questions.length} 题</span>
        <span class="muted-text">多选采用全对得分；专项训练不设倒计时。</span>
      </div>
      <div class="q-list" id="bankList">${bankRows(list)}</div>
    </section>`;
  }

  function bankRows(list) {
    if (!list.length) return '<div class="empty-panel"><p>当前筛选没有题目。换一个知识点或作答状态试试。</p></div>';
    return list.map(q => {
      const st = questionStatus(q.id);
      const teacherAns = state.settings.teacher ? `<span class="pill gold">答案 ${q.answerKey.correctOptionIds.join('')}</span>` : '';
      return `<div class="q-row">
        <div class="q-row-main">
          <div class="q-meta"><span>${KIND[q.kind]}</span><span>${esc(lessonTitle(q.lessonId))}</span><span>${DIFF[q.difficulty]}</span><span>${esc(q.errorTag)}</span></div>
          <p class="q-stem">${esc(q.stem)}</p>
        </div>
        <div class="q-row-side">${teacherAns}<span class="pill ${st.cls}">${st.text}</span></div>
      </div>`;
    }).join('');
  }

  function refreshBank() {
    const list = bankList();
    const listNode = document.getElementById('bankList');
    const countNode = document.getElementById('bankCount');
    if (listNode) listNode.innerHTML = bankRows(list);
    if (countNode) countNode.textContent = String(list.length);
  }

  /* ---------- 专项训练 ---------- */
  function viewPractice(session) {
    const checkedIds = Object.keys(session.checked);
    const correct = checkedIds.filter(id => session.checked[id].correct).length;
    const done = session.status === 'completed';
    const accuracy = checkedIds.length ? Math.round(correct / checkedIds.length * 100) : 0;
    const cards = session.questionIds.map((qid, i) => practiceCard(session, questionById[qid], i)).join('');
    const summary = done ? `<div class="result-banner ${accuracy >= 80 ? 'good' : 'warn'}">
        <div><strong>${correct} / ${checkedIds.length} 题答对</strong><p>正确率 ${accuracy}%（按已检查题目计算）· 已检查 ${checkedIds.length}/${session.questionIds.length} 题${checkedIds.length < session.questionIds.length ? `，未作答 ${session.questionIds.length - checkedIds.length} 题` : ''}。错题已加入错题本，掌握度已更新。</p></div>
        <div class="banner-actions"><a class="btn sm" href="#/bank">再练一组</a><a class="btn sm ghost" href="#/mistakes">查看错题本</a><a class="btn sm ghost" href="#/exam/final">进入结课卷</a></div>
      </div>` : '';

    return `<div class="breadcrumb"><a href="#/bank">题库专项</a><span>/</span><span>${esc(session.title)}</span></div>
      <div class="page-head compact">
        <div class="eyebrow">练习 · ${session.questionIds.length} 题</div>
        <div class="block-head"><h1>${esc(session.title)}</h1>
          ${done ? '<span class="pill good">已完成</span>' : `<button class="btn sm ghost" data-action="finish-practice" data-session="${session.id}">结束训练</button>`}
        </div>
        <p class="lead">已检查 ${checkedIds.length} / ${session.questionIds.length} 题 · 正确 ${correct} 题 · 正确率 ${accuracy}%</p>
        <div class="mastery-bar"><span style="width:${session.questionIds.length ? Math.round(checkedIds.length / session.questionIds.length * 100) : 0}%"></span></div>
      </div>
      ${summary}
      <div class="practice-list">${cards}</div>
      <div class="bottom-actions"><a class="btn ghost" href="#/bank">← 返回题库</a>${done ? '' : `<button class="btn" data-action="finish-practice" data-session="${session.id}">结束训练并查看总结</button>`}</div>`;
  }

  function practiceCard(session, q, index) {
    const checked = session.checked[q.id];
    const chosen = session.answers[q.id] || [];
    const hints = session.hints[q.id] || 0;
    const locked = !!checked || session.status === 'completed';
    const options = q.options.map(o => `<label class="opt ${chosen.includes(o.id) ? 'selected' : ''}">
      <input type="${q.kind === 'multiple' ? 'checkbox' : 'radio'}" name="pq_${q.id}" value="${o.id}" ${chosen.includes(o.id) ? 'checked' : ''} ${locked ? 'disabled' : ''}>
      <span class="opt-id">${o.id}</span><span>${esc(o.text)}</span>
    </label>`).join('');

    let body = '';
    if (checked) {
      const correct = checked.correct;
      body = `<div class="q-feedback ${correct ? 'good' : 'bad'}">
        <strong>${correct ? '回答正确' : '回答错误'}</strong>
        <p>正确答案：${esc(answerText(q.id, q.answerKey.correctOptionIds))}${chosen.length ? ` ｜ 你的选择：${esc(answerText(q.id, chosen))}` : ''}</p>
        <p>${esc(q.explanation.summary)}</p>
        ${q.explanation.steps && q.explanation.steps.length ? `<ol>${q.explanation.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
        ${correct ? '' : `<p class="error-tag">错因标签：${esc(q.errorTag)}</p>`}
        <a class="text-link" href="#/learn/${q.lessonId}">回到「${esc(lessonTitle(q.lessonId))}」→</a>
      </div>`;
    } else if (session.status === 'in_progress') {
      body = `<div class="q-actions">
        <button class="btn sm ghost" data-action="practice-hint" data-session="${session.id}" data-qid="${q.id}">提示${hints ? `（已用 ${hints} 次）` : ''}</button>
        <button class="btn sm" data-action="practice-check" data-session="${session.id}" data-qid="${q.id}">检查答案</button>
      </div>`;
    } else {
      body = `<div class="q-feedback"><strong>本题未作答</strong><p>训练已结束，可以在题库中重新练习这类题。</p><a class="text-link" href="#/learn/${q.lessonId}">回到「${esc(lessonTitle(q.lessonId))}」→</a></div>`;
    }

    const hintBox = hints ? `<div class="hint-box"><strong>分级提示</strong><ul>${q.hints.slice(0, hints).map(h => `<li>${esc(h)}</li>`).join('')}</ul></div>` : '';

    return `<article class="q-card" id="q-${q.id}" data-pq="${q.id}" data-session="${session.id}">
      <div class="q-head"><span class="q-index">第 ${index + 1} 题</span><span class="pill">${KIND[q.kind]}</span><span class="pill">${DIFF[q.difficulty]}</span><span class="q-lesson">${esc(lessonTitle(q.lessonId))}</span></div>
      <h3 class="q-stem">${esc(q.stem)}</h3>
      <div class="q-options">${options}</div>
      ${hintBox}
      ${body}
    </article>`;
  }

  /* ---------- 整卷考试 ---------- */
  function viewExamList() {
    return `<div class="page-head">
      <h1>整卷考试</h1>
      <p class="lead">草稿自动保存在本机。多选题全对才得分，交卷后可看解析。</p>
    </div>
    <div class="paper-grid">${C.papers.map(paperCard).join('')}</div>
    <section class="panel">
      <h2>考试规则</h2>
      <ul class="rule-list">
        <li>开始后倒计时立即运行，关闭页面不会暂停；再次进入可继续作答。</li>
        <li>每次选择都会写入本机草稿，交卷使用一次性的提交动作，重复点击不会重复计分。</li>
        <li>单选题与判断题按唯一正确项判分；多选题采用全对得分、错选或漏选不得分。</li>
        <li>交卷后才显示正确答案、解析与错因标签；错题会进入错题本。</li>
        <li>当前版本只包含客观题，不提供主观题 AI 评分。</li>
        <li>本站为纯静态演示：作答页不渲染答案，交卷后才插入解析；但题库文件本身仍可被技术用户查看，不能用于高利害考试。</li>
      </ul>
    </section>`;
  }

  function viewExamIntro(paper) {
    const progress = paperProgress(paper.id);
    const coverage = [...new Set(paper.items.map(it => questionById[it.questionId].lessonId))];
    const bestText = progress.best ? `${progress.best.result.percent}%（${progress.best.result.score}/${progress.best.result.max} 分）` : '尚未作答';
    return `<div class="breadcrumb"><a href="#/exam">整卷考试</a><span>/</span><span>${esc(paper.title)}</span></div>
      <div class="exam-intro">
        <div class="eyebrow">${paper.items.length} 题 · ${paper.durationMin} 分钟 · ${paperPoints(paper)} 分</div>
        <h1>${esc(paper.title)}</h1>
        <p class="lead">${esc(paper.description)}</p>
        <div class="meta-row">
          <span class="pill ${progress.best && progress.best.result.passed ? 'good' : 'muted'}">最佳成绩：${bestText}</span>
          <span class="pill muted">及格线 ${paper.passScore}%</span>
          <span class="pill muted">已考 ${progress.count} 次</span>
        </div>
        <div class="coverage"><strong>覆盖知识点：</strong>${coverage.map(id => `<a class="tag" href="#/learn/${id}">${esc(lessonTitle(id))}</a>`).join('')}</div>
        ${progress.inProgress ? `<div class="notice warn-notice"><strong>有一份未完成的作答</strong><p>倒计时仍在运行。继续作答会回到原来的草稿，不会重新计时。</p></div>` : ''}
        <div class="hero-actions">
          <button class="btn" data-action="start-paper" data-paper="${paper.id}">${progress.inProgress ? '继续答题' : '开始考试'}</button>
          <a class="btn ghost" href="#/exam">返回试卷列表</a>
        </div>
        <div class="rules-box">
          <h3>作答规则</h3>
          <ul class="rule-list">
            <li>限时 ${paper.durationMin} 分钟，时间到自动交卷；已答内容会保留。</li>
            <li>作答过程写入本机草稿，刷新或关闭页面后可继续。</li>
            <li>交卷后显示分数、正确答案、解析和错因；错题进入错题本。</li>
            <li>多选题全对得分，错选或漏选不得分。</li>
          </ul>
        </div>
        <p class="source-note">本卷为原创教学题，仅用于课程练习，不构成诊疗或处方。</p>
      </div>`;
  }

  function viewAttempt(attempt) {
    if (attempt.status === 'submitted') return viewResult(attempt);
    const answered = attempt.snapshot.items.filter(it => (attempt.answers[it.qid] || []).length).length;
    const cards = attempt.snapshot.items.map((it, i) => examCard(attempt, it, i)).join('');
    const sheet = attempt.snapshot.items.map((it, i) => `<button type="button" class="sheet-btn ${(attempt.answers[it.qid] || []).length ? 'answered' : ''}" data-action="jump-question" data-qid="${it.qid}" data-qnav="${it.qid}">${i + 1}</button>`).join('');
    return `<div class="exam-shell" data-attempt="${attempt.id}">
      <div class="exam-bar">
        <div><strong>${esc(attempt.paperTitle)}</strong></div>
        <div class="exam-bar-mid"><span>已答 <strong id="answeredCount">${answered}</strong> / ${attempt.snapshot.items.length}</span><span class="save-state" id="saveState">草稿已保存</span></div>
        <div class="timer" id="examTimer"><span>剩余</span><strong id="examTimeLeft">${fmtClock(attempt.deadline - Date.now())}</strong></div>
        <button class="btn sm" data-action="submit-exam" data-attempt="${attempt.id}">交卷</button>
      </div>
      <div class="answer-sheet" aria-label="答题卡"><strong>答题卡</strong><div class="sheet-grid">${sheet}</div></div>
      <div class="exam-cards">${cards}</div>
      <div class="bottom-actions"><button class="btn" data-action="submit-exam" data-attempt="${attempt.id}">交卷并查看结果</button><span class="muted-text">交卷后不可修改。</span></div>
    </div>`;
  }

  function examCard(attempt, item, index) {
    const chosen = attempt.answers[item.qid] || [];
    const options = item.options.map(o => `<label class="opt ${chosen.includes(o.id) ? 'selected' : ''}">
      <input type="${item.kind === 'multiple' ? 'checkbox' : 'radio'}" name="eq_${item.qid}" value="${o.id}" ${chosen.includes(o.id) ? 'checked' : ''}>
      <span class="opt-id">${o.id}</span><span>${esc(o.text)}</span>
    </label>`).join('');
    return `<article class="q-card exam-q" id="q-${item.qid}" data-eq="${item.qid}" data-attempt="${attempt.id}">
      <div class="q-head"><span class="q-index">第 ${index + 1} 题</span><span class="pill">${KIND[item.kind]}</span><span class="pill">${DIFF[item.difficulty]}</span><span class="q-lesson">${esc(lessonTitle(item.lessonId))}</span><span class="q-points">${item.points} 分</span></div>
      <h3 class="q-stem">${esc(item.stem)}</h3>
      <div class="q-options">${options}</div>
    </article>`;
  }

  function startTimer(attempt) {
    if (timerId) clearInterval(timerId);
    const tick = () => {
      const current = state.attempts.find(a => a.id === attempt.id);
      const timeNode = document.getElementById('examTimeLeft');
      if (!current || current.status !== 'in_progress') { clearInterval(timerId); timerId = null; return; }
      const left = current.deadline - Date.now();
      if (timeNode) {
        timeNode.textContent = fmtClock(left);
        timeNode.classList.toggle('urgent', left <= 300000);
      }
      if (left <= 0) {
        clearInterval(timerId);
        timerId = null;
        submitAttempt(current.id, true);
        nav('result/' + current.id);
      }
    };
    tick();
    timerId = setInterval(tick, 1000);
  }

  function updateExamAnswered(attempt) {
    const count = attempt.snapshot.items.filter(it => (attempt.answers[it.qid] || []).length).length;
    const countNode = document.getElementById('answeredCount');
    if (countNode) countNode.textContent = String(count);
    const saveNode = document.getElementById('saveState');
    if (saveNode) saveNode.textContent = '草稿已保存 ' + new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    document.querySelectorAll('[data-qnav]').forEach(node => {
      const qid = node.dataset.qnav;
      node.classList.toggle('answered', (attempt.answers[qid] || []).length > 0);
    });
  }

  /* ---------- 结果与解析 ---------- */
  function viewResult(attempt) {
    const r = attempt.result;
    if (!r) return notFound('结果尚未生成。');
    const usedMin = Math.max(1, Math.round((attempt.submittedAt - attempt.startedAt) / 60000));
    const byLesson = {};
    r.items.forEach(it => {
      if (!byLesson[it.lessonId]) byLesson[it.lessonId] = { correct: 0, total: 0 };
      byLesson[it.lessonId].total += 1;
      if (it.correct) byLesson[it.lessonId].correct += 1;
    });
    const wrongIds = r.items.filter(it => !it.correct).map(it => it.qid);
    return `<div class="breadcrumb"><a href="#/exam">整卷考试</a><span>/</span><span>${esc(attempt.paperTitle)} · 成绩</span></div>
      <div class="result-hero ${r.passed ? 'passed' : 'failed'}">
        <div class="score-ring" style="--pct:${r.percent}"><strong>${r.percent}%</strong><span>${r.score} / ${r.max} 分</span></div>
        <div class="result-copy">
          <div class="eyebrow">${r.passed ? '已及格' : '未及格'}</div>
          <h1>${esc(attempt.paperTitle)}</h1>

          <div class="meta-row">
            <span class="pill ${r.passed ? 'good' : 'warn'}">${r.passed ? '通过' : '未通过'} · 及格线 ${r.passScore}%</span>
            <span class="pill muted">答对 ${r.correctCount} / ${r.total} 题</span>
            <span class="pill muted">用时约 ${usedMin} 分钟</span>
            <span class="pill muted">${fmtDate(attempt.submittedAt)}</span>
            ${attempt.autoSubmitted ? '<span class="pill gold">时间到自动交卷</span>' : ''}
          </div>
          <div class="hero-actions">
            ${wrongIds.length ? `<button class="btn" data-action="retry-wrong" data-attempt="${attempt.id}">重练本次错题（${wrongIds.length}）</button>` : ''}
            <button class="btn ghost" data-action="retake-paper" data-paper="${attempt.paperId}">再考一次</button>
            <a class="btn ghost" href="#/record">查看学习档案</a>
          </div>
        </div>
      </div>

      <section class="panel">
        <div class="panel-head"><div><h2>知识点得分</h2><p>按知识点统计本次作答，定位需要回看的地方。</p></div></div>
        <div class="score-bars">${Object.keys(byLesson).map(id => {
          const item = byLesson[id];
          const pct = Math.round(item.correct / item.total * 100);
          return `<a class="score-bar-row" href="#/learn/${id}"><span class="score-bar-label">${esc(lessonTitle(id))}</span><div class="mastery-bar"><span style="width:${pct}%"></span></div><strong>${item.correct}/${item.total}</strong></a>`;
        }).join('')}</div>
      </section>

      <section class="panel">
        <div class="panel-head"><div><h2>逐题解析</h2><p>答案、解析与错因只在交卷后显示；错题已加入错题本。</p></div></div>
        <div class="result-list">${r.items.map((it, i) => `<article class="result-item ${it.correct ? 'correct' : 'wrong'}">
          <div class="result-item-head"><span class="q-index">第 ${i + 1} 题</span><span class="pill">${KIND[it.kind]}</span><span class="pill">${DIFF[it.difficulty]}</span><span class="pill ${it.correct ? 'good' : 'warn'}">${it.correct ? '答对' : '答错'}</span><span class="q-points">${it.pointsAwarded} / ${it.points} 分</span></div>
          <h3 class="q-stem">${esc(it.stem)}</h3>
          <div class="result-answer">
            <p><strong>你的选择：</strong>${esc(answerText(it.qid, it.chosen, it.options))}</p>
            <p><strong>正确答案：</strong>${esc(answerText(it.qid, it.answerKey, it.options))}</p>
            <p><strong>解析：</strong>${esc(it.explanation.summary)}</p>
            ${it.explanation.steps && it.explanation.steps.length ? `<ol>${it.explanation.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
            ${it.correct ? '' : `<p class="error-tag">错因标签：${esc(it.errorTag)}</p>`}
            <a class="text-link" href="#/learn/${it.lessonId}">回到「${esc(lessonTitle(it.lessonId))}」→</a>
          </div>
        </article>`).join('')}</div>
      </section>
      <p class="source-note">本次作答按提交时的题目版本评分（题目版本 v${attempt.snapshot.items[0] ? attempt.snapshot.items[0].version : 1}）。历史成绩不会因后续修订而变化。</p>`;
  }

  /* ---------- 错题本 ---------- */
  function viewMistakes() {
    const unresolved = unresolvedMistakes();
    const resolved = Object.keys(state.mistakes)
      .map(id => ({ q: questionById[id], m: state.mistakes[id] }))
      .filter(x => x.q && x.m.resolved)
      .sort((a, b) => (b.m.resolvedAt || 0) - (a.m.resolvedAt || 0));

    const row = item => `<details class="mistake-card">
      <summary>
        <div><div class="q-meta"><span>${KIND[item.q.kind]}</span><span>${esc(lessonTitle(item.q.lessonId))}</span><span>${esc(item.q.errorTag)}</span></div>
        <p class="q-stem">${esc(item.q.stem)}</p></div>
        <span class="pill ${item.m.resolved ? 'good' : 'warn'}">${item.m.resolved ? '已解决' : `错 ${item.m.count} 次`}</span>
      </summary>
      <div class="mistake-body">
        <p><strong>正确答案：</strong>${esc(answerText(item.q.id, item.q.answerKey.correctOptionIds))}</p>
        <p><strong>解析：</strong>${esc(item.q.explanation.summary)}</p>
        <p class="muted-text">最近出错：${fmtDate(item.m.lastAt)}${item.m.blank ? ' · 当时未作答' : ''}</p>
        <div class="hero-actions">
          <button class="btn sm ghost" data-action="retry-one" data-qid="${item.q.id}">重练这题</button>
          <a class="text-link" href="#/learn/${item.q.lessonId}">回到知识点 →</a>
        </div>
      </div>
    </details>`;

    return `<div class="page-head">
      <h1>错题本</h1>
      <p class="lead">重练答对的题目收在“已解决”里。</p>
      <div class="hero-actions">
        ${unresolved.length ? `<button class="btn" data-action="retry-mistakes">重练全部待复习（${unresolved.length}）</button>` : '<span class="pill good">当前没有待复习错题</span>'}
        <a class="btn ghost" href="#/bank">去题库筛题</a>
      </div>
    </div>
    <section class="panel">
      <div class="panel-head"><div><h2>待复习</h2><p>按最近出错时间排序。</p></div><span class="pill warn">${unresolved.length} 题</span></div>
      <div class="mistake-list">${unresolved.length ? unresolved.map(row).join('') : '<div class="empty-panel"><p>没有待复习错题。可以去做一组专项训练。</p></div>'}</div>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>已解决</h2><p>重新答对后自动归档，用于回看。</p></div><span class="pill muted">${resolved.length} 题</span></div>
      <div class="mistake-list">${resolved.length ? resolved.map(row).join('') : '<div class="empty-panel"><p>还没有已解决的错题。</p></div>'}</div>
    </section>`;
  }

  /* ---------- 学习档案 ---------- */
  function viewRecord() {
    const stat = overallStats();
    const exams = state.attempts.filter(a => a.status === 'submitted').sort((a, b) => b.submittedAt - a.submittedAt);
    const practices = state.sessions.filter(s => s.status === 'completed').sort((a, b) => (b.completedAt || 0) - (a.completedAt || 0));
    const masteryRows = lessons.map((l, i) => {
      const m = masteryOf(l.id);
      return `<tr><td>${i + 1}</td><td><a class="text-link" href="#/learn/${l.id}">${esc(l.title)}</a></td><td><span class="pill ${m.cls}">${m.label}</span></td><td>${m.n}</td><td>${Math.round(m.acc * 100)}%</td><td>${m.hints}</td><td>${m.n ? `<div class="mastery-bar small"><span style="width:${Math.round(m.acc * 100)}%"></span></div>` : ''}</td></tr>`;
    }).join('');

    return `<div class="page-head">
      <h1>学习档案</h1>
      <p class="lead">作答历史、知识点掌握度与错题状态都保存在本机浏览器，不上传服务器。</p>
    </div>
    <div class="stat-grid">
      <div class="stat-card"><strong>${stat.mastered}/${lessons.length}</strong><span>已掌握知识点</span></div>
      <div class="stat-card"><strong>${stat.answered}</strong><span>累计作答</span></div>
      <div class="stat-card"><strong>${stat.accuracy}%</strong><span>累计正确率</span></div>
      <div class="stat-card"><strong>${stat.mistakes}</strong><span>待复习错题</span></div>
    </div>

    <section class="panel">
      <div class="panel-head"><div><h2>知识点掌握度</h2><p>${esc(C.masteryRule)}</p></div></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>#</th><th>知识点</th><th>状态</th><th>样本</th><th>正确率</th><th>提示</th><th>进度</th></tr></thead><tbody>${masteryRows}</tbody></table></div>
    </section>

    ${labs.index(state.labs)}
    <section class="panel">
      <div class="panel-head"><div><h2>整卷成绩</h2><p>只统计已交卷的整卷作答；专项训练不进入这里。</p></div></div>
      ${exams.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>试卷</th><th>分数</th><th>正确率</th><th>用时</th><th>交卷时间</th><th></th></tr></thead><tbody>
        ${exams.map(a => `<tr><td>${esc(a.paperTitle)}</td><td>${a.result.score} / ${a.result.max}</td><td>${a.result.percent}%</td><td>${Math.max(1, Math.round((a.submittedAt - a.startedAt) / 60000))} 分钟</td><td>${fmtDate(a.submittedAt)}${a.autoSubmitted ? ' · 自动' : ''}</td><td><a class="text-link" href="#/result/${a.id}">查看解析</a></td></tr>`).join('')}
      </tbody></table></div>` : '<div class="empty-panel"><p>还没有整卷成绩。<a class="text-link" href="#/exam/diagnostic">入门测验卷</a>。</p></div>'}
    </section>

    <section class="panel">
      <div class="panel-head"><div><h2>专项训练记录</h2><p>每一组训练单独统计，不和整卷混算。</p></div></div>
      ${practices.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>训练</th><th>答对</th><th>正确率</th><th>完成时间</th></tr></thead><tbody>
        ${practices.map(s => {
          const ids = Object.keys(s.checked);
          const correct = ids.filter(id => s.checked[id].correct).length;
          const pct = ids.length ? Math.round(correct / ids.length * 100) : 0;
          return `<tr><td>${esc(s.title)}</td><td>${correct} / ${ids.length}</td><td>${pct}%</td><td>${fmtDate(s.completedAt || s.startedAt)}</td></tr>`;
        }).join('')}
      </tbody></table></div>` : '<div class="empty-panel"><p>还没有已完成的专项训练。</p></div>'}
    </section>

    <section class="panel">
      <div class="panel-head"><div><h2>本机数据</h2><p>学习数据仅保存在当前浏览器。换设备或清理浏览器数据后不会自动恢复。</p></div></div>
      <div class="hero-actions">
        <button class="btn ghost" data-action="export-data">导出学习数据（JSON）</button>
        <button class="btn ghost danger" data-action="reset-data">清空本机学习数据</button>
      </div>
    </section>`;
  }

  /* ---------- 教师工作台 ---------- */
  function papers(lesson){
    const entries=window.STUDIES.filter(x=>!lesson||x.lesson===lesson);
    return entries.length?`<section class="panel papers"><h2>备课文献</h2>
    ${entries.map(x=>`<article class="citation"><h3>${x.topic}</h3><p>${x.text}</p>
      <a class="text-link" href="https://www.nature.com/articles/${x.id}" target="_blank" rel="noopener">${x.author} · ${x.journal} · ${x.year} ↗</a></article>`).join('')}</section>`:'';
  }
  function viewTeacher() {
    if (!state.settings.teacher) {
      return `<div class="page-head"><h1>教师工作台</h1><p class="lead">题目审校 · 备课文献 · 试卷与错因</p></div>
        <div class="panel empty-panel"><p>教师工作台需要先开启教师备课模式。</p><button class="btn" data-action="enable-teacher">开启教师备课模式</button></div>`;
    }
    const usage = {};
    C.papers.forEach(p => p.items.forEach(it => { usage[it.questionId] = (usage[it.questionId] || 0) + 1; }));
    const dist = {};
    Object.keys(state.mistakes).forEach(qid => {
      const q = questionById[qid];
      if (!q) return;
      dist[q.errorTag] = (dist[q.errorTag] || 0) + state.mistakes[qid].count;
    });
    const maxDist = Math.max(1, ...Object.values(dist));
    const rows = C.questions.map(q => `<tr>
      <td class="mono">${esc(q.id)}</td><td>${esc(lessonTitle(q.lessonId))}</td><td>${KIND[q.kind]}</td><td>${DIFF[q.difficulty]}</td>
      <td>${esc(q.answerKey.correctOptionIds.join(''))}</td><td>${usage[q.id] || 0} 套卷</td><td><span class="pill muted">${esc(q.reviewStatus)}</span></td><td>${esc(q.source.type)}</td>
    </tr>`).join('');

    return `<div class="page-head">
      <h1>教师工作台</h1>
      </div>
    ${labs.index()}
    ${papers()}
    <section class="panel">
      <div class="panel-head"><div><h2>题目审校</h2><p>共 ${C.questions.length} 题。答案仅供教师核对，不应在作答前展示给学生。</p></div></div>
      <div class="table-wrap"><table class="data-table teacher-table"><thead><tr><th>ID</th><th>知识点</th><th>题型</th><th>难度</th><th>答案</th><th>组卷次数</th><th>审校</th><th>来源</th></tr></thead><tbody>${rows}</tbody></table></div>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>试卷蓝图</h2><p>试卷引用固定题目版本；修订题目时应出新版本，避免篡改历史成绩。</p></div></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>试卷</th><th>题量</th><th>总分</th><th>时长</th><th>及格线</th><th>多选规则</th></tr></thead><tbody>
        ${C.papers.map(p => `<tr><td>${esc(p.title)}</td><td>${p.items.length}</td><td>${paperPoints(p)}</td><td>${p.durationMin} 分钟</td><td>${p.passScore}%</td><td>${p.partialCredit === 'all_or_nothing' ? '全对得分' : esc(p.partialCredit)}</td></tr>`).join('')}
      </tbody></table></div>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>本机错因分布</h2><p>来自当前浏览器的错题记录，仅用于试讲与课堂讨论。</p></div></div>
      ${Object.keys(dist).length ? `<div class="dist-list">${Object.keys(dist).sort((a, b) => dist[b] - dist[a]).map(k => `<div class="dist-row"><span>${esc(k)}</span><div class="mastery-bar"><span style="width:${Math.round(dist[k] / maxDist * 100)}%"></span></div><strong>${dist[k]}</strong></div>`).join('')}</div>` : '<div class="empty-panel"><p>本机还没有错题数据。</p></div>'}
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>教学提示</h2><p>每课的重点提醒与常见错误。</p></div></div>
      <div class="teacher-notes">${lessons.map(l => `<div class="teacher-note-item"><h3>${esc(l.title)}</h3><p>${esc(l.teacherNote)}</p><p class="muted-text">掌握标准：${esc(l.masteryStandard)}</p></div>`).join('')}</div>
    </section>`;
  }

  /* ---------- 交互 ---------- */
  main.addEventListener('change', event => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) return;

    if (target.matches('.bank-filters select')) {
      bankFilters[target.dataset.filter] = target.value;
      refreshBank();
      return;
    }

    const practiceCardNode = target.closest('[data-pq]');
    if (practiceCardNode && target.matches('input')) {
      const session = state.sessions.find(s => s.id === practiceCardNode.dataset.session);
      if (!session) return;
      const qid = practiceCardNode.dataset.pq;
      session.answers[qid] = [...practiceCardNode.querySelectorAll('input:checked')].map(i => i.value);
      practiceCardNode.querySelectorAll('.opt').forEach(label => {
        const input = label.querySelector('input');
        label.classList.toggle('selected', !!(input && input.checked));
      });
      save();
      return;
    }

    const examCardNode = target.closest('[data-eq]');
    if (examCardNode && target.matches('input')) {
      const attempt = state.attempts.find(a => a.id === examCardNode.dataset.attempt);
      if (!attempt || attempt.status !== 'in_progress') return;
      const qid = examCardNode.dataset.eq;
      attempt.answers[qid] = [...examCardNode.querySelectorAll('input:checked')].map(i => i.value);
      attempt.lastSavedAt = Date.now();
      examCardNode.querySelectorAll('.opt').forEach(label => {
        const input = label.querySelector('input');
        label.classList.toggle('selected', !!(input && input.checked));
      });
      save();
      updateExamAnswered(attempt);
    }
  });

  main.addEventListener('click', event => {
    const actionNode = event.target.closest('[data-action]');
    if (!actionNode) return;
    const action = actionNode.dataset.action;

    if (action === 'jump-question') {
      scrollToQuestion(actionNode.dataset.qid);
      return;
    }

    if (action === 'start-paper') {
      const paperId = actionNode.dataset.paper;
      const existing = state.attempts.find(a => a.paperId === paperId && a.status === 'in_progress');
      const attempt = existing || startExam(paperId);
      if (attempt) nav('attempt/' + attempt.id);
      return;
    }

    if (action === 'start-bank') {
      const list = bankList();
      if (!list.length) { window.alert('当前筛选没有题目，请调整筛选条件。'); return; }
      const limit = bankFilters.count === 'all' ? list.length : Math.min(list.length, Number(bankFilters.count));
      const session = createPractice(`专项训练 · ${limit} 题`, list.slice(0, limit).map(q => q.id), 'bank');
      if (session) nav('practice/' + session.id);
      return;
    }

    if (action === 'start-lesson-practice') {
      const lesson = lessonById[actionNode.dataset.lesson];
      if (!lesson) return;
      const session = createPractice(`独立练习 · ${lesson.title}`, lesson.practice, 'lesson');
      if (session) nav('practice/' + session.id);
      return;
    }

    if (action === 'start-prereq') {
      const lesson = lessonById[actionNode.dataset.lesson];
      if (!lesson || !lesson.prerequisites.lessonId) return;
      const before = lessonById[lesson.prerequisites.lessonId];
      const session = createPractice(`先修诊断 · ${before.title}`, lesson.prerequisites.questionIds, 'prereq');
      if (session) nav('practice/' + session.id);
      return;
    }

    if (action === 'practice-hint') {
      const session = state.sessions.find(s => s.id === actionNode.dataset.session);
      if (!session) return;
      const qid = actionNode.dataset.qid;
      const q = questionById[qid];
      if (!q) return;
      const used = session.hints[qid] || 0;
      if (used >= q.hints.length) { window.alert('这道题没有更多提示了。'); return; }
      session.hints[qid] = used + 1;
      save();
      render();
      scrollToQuestion(qid);
      return;
    }

    if (action === 'practice-check') {
      const session = state.sessions.find(s => s.id === actionNode.dataset.session);
      if (!session) return;
      const qid = actionNode.dataset.qid;
      checkPracticeQuestion(session, qid);
      render();
      scrollToQuestion(qid);
      return;
    }

    if (action === 'finish-practice') {
      const session = state.sessions.find(s => s.id === actionNode.dataset.session);
      if (!session) return;
      if (!Object.keys(session.checked).length) { window.alert('还没有检查任何题目。先作答再结束训练。'); return; }
      if (session.status !== 'completed') {
        session.status = 'completed';
        session.completedAt = Date.now();
        save();
      }
      render();
      return;
    }

    if (action === 'submit-exam') {
      const attempt = state.attempts.find(a => a.id === actionNode.dataset.attempt);
      if (!attempt || attempt.status !== 'in_progress') return;
      const unanswered = attempt.snapshot.items.filter(it => !(attempt.answers[it.qid] || []).length).length;
      const message = unanswered
        ? `还有 ${unanswered} 题未作答。交卷后不能修改，确认交卷？`
        : '确认交卷？交卷后不能修改答案。';
      if (!window.confirm(message)) return;
      submitAttempt(attempt.id, false);
      nav('result/' + attempt.id);
      return;
    }

    if (action === 'retry-wrong') {
      const attempt = state.attempts.find(a => a.id === actionNode.dataset.attempt);
      if (!attempt || !attempt.result) return;
      const ids = attempt.result.items.filter(it => !it.correct).map(it => it.qid);
      if (!ids.length) { window.alert('本次没有错题。'); return; }
      const session = createPractice('重练本次错题', ids, 'retry');
      if (session) nav('practice/' + session.id);
      return;
    }

    if (action === 'retake-paper') {
      const paperId = actionNode.dataset.paper;
      const existing = state.attempts.find(a => a.paperId === paperId && a.status === 'in_progress');
      if (existing) { nav('attempt/' + existing.id); return; }
      const attempt = startExam(paperId);
      if (attempt) nav('attempt/' + attempt.id);
      return;
    }

    if (action === 'retry-mistakes' || action === 'retry-one') {
      const ids = action === 'retry-one'
        ? [actionNode.dataset.qid]
        : unresolvedMistakes().map(item => item.q.id);
      if (!ids.length) { window.alert('没有可重练的错题。'); return; }
      const session = createPractice(action === 'retry-one' ? '重练错题' : '错题重练', ids, 'mistake');
      if (session) nav('practice/' + session.id);
      return;
    }

    if (action === 'export-data') {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `gewu-course-progress-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      return;
    }

    if (action === 'reset-data') {
      if (!window.confirm('清空本机的作答、错题与掌握度？操作不可撤销。')) return;
      state = freshState();
      save();
      render();
      return;
    }

    if (action === 'enable-teacher') {
      state.settings.teacher = true;
      save();
      render();
    }
  });

  function scrollToQuestion(qid) {
    const node = document.getElementById('q-' + qid);
    if (node) node.scrollIntoView({ block: 'center' });
  }

  if (teacherBtn) {
    teacherBtn.addEventListener('click', () => {
      state.settings.teacher = !state.settings.teacher;
      save();
      render();
    });
  }

  window.addEventListener('hashchange', render);
  applyTeacher();
  render();
})();
