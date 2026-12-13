(function () {
  'use strict';

  const C = window.COURSE_DATA;
  const main = document.getElementById('courseMain');
  const reader=window.createReader(main,window.COURSE_READER);
  const sidebar = document.getElementById('courseSidebar');
  const teacherBtn = document.getElementById('teacherToggle');
  if (!C) { main.textContent = '课程数据未加载。'; return; }

  const KEY = 'gewu-course-notes25-v1';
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
      teacherBtn.textContent = state.settings.teacher ? '退出教师模式' : '教师模式';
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
    if (n) { label = '练习中'; cls = 'muted'; }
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
    if (parts[0]==='learn') {
      if(parts[1]==='intro')parts[1]='yinyang';
      if(parts[1]==='safety')parts[1]='formula';
    }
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
      case 'year': return `<article class="chapter"><a href="#/overview">← 目录</a>
        <h1>四季图卷</h1>${reader.year()}
        <footer><a href="#/learn/yinyang">阴阳五行学说 →</a><a href="#/lab/pulse">指下浮沉 →</a></footer></article>`;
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
      if(parts[2]==='point' && /^[1-8]$/.test(parts[3])){
        const d=main.querySelector('[data-case="'+parts[3]+'"]');
        if(d){
          d.open=true;
          d.querySelector('summary').focus({preventScroll:true});
          d.scrollIntoView({block:'start'});
        }
      }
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
  const chapterLabs=l=>window.CLASS_LABS.items.filter(x=>(x.lesson||x.id)===l.id);
  const labLinks=l=>chapterLabs(l).map(x=>`<a href="#/lab/${x.id}">${x.title} ${!state.settings.teacher&&state.labs[x.id]?'✓':'↗'}</a>`).join('');
  function viewOverview() {
    const next=continueLesson();
    return `<header class="notes-cover">
      <h1>中兽医学课堂</h1>
      <div class="hero-actions">
        <a class="btn" href="#/learn/${next.id}">${state.lastLesson?'继续':'开始'} · ${next.title}</a>
        <a class="btn ghost" href="#/year">四季图卷</a>
        ${state.settings.teacher?'<a href="#/teacher" class="btn ghost">教师工作台</a>':''}
      </div>
      <span class="spot spot-books" aria-hidden="true"></span>
    </header>
    <div class="chapter-list">${lessons.map(l=>`<article>
      <a href="#/learn/${l.id}"><em>${String(l.chapter).padStart(2,'0')}</em><h2>${l.title}</h2><small>第 ${l.pages} 页</small></a>
      <nav aria-label="${l.title}练习">${labLinks(l)}</nav></article>`).join('')}
    </div>
    <div class="paper-grid">${C.papers.map(paperCard).join('')}</div>
    <p class="source-note">《中兽医学》第四版与课堂讲义 · 传统理论学习，不作诊疗依据。</p>`;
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


  const draft=new Map();
  function pointLink(q) {
    const l=lessonById[q.lessonId], n=window.REVIEW_POINTS[l.id][l.practice.indexOf(q.id)];
    return `<a class="text-link" href="#/learn/${l.id}/point/${n}">${esc(l.notes[n-1][0])} →</a>`;
  }
  function pointCases(l){
    return `<section class="point-list" aria-label="情境辨析">${l.notes.map(([term,meaning],j)=>{
      const [page,scene,ask,a,b]=window.COURSE_CASES[l.id][j];
      return `<details data-case="${j+1}" data-lesson="${l.id}">
       <summary><b>${esc(term)}</b><span>${esc(meaning)}</span></summary>
       <div class="point-body"><p>${esc(scene)}</p><h3>${esc(ask)}</h3>
       <div class="point-choices">${[a,b].map((v,k)=>`<button type="button" data-pick="${k}" aria-pressed="false">${esc(v)}</button>`).join('')}</div>
       <p role="status"></p><small>讲义第 ${page} 页</small></div></details>`;
    }).join('')}</section>`;
  }
  main.addEventListener('click',e=>{
    const b=e.target.closest('[data-pick]');
    if(!b)return;
    const d=b.closest('[data-case]'), row=window.COURSE_CASES[d.dataset.lesson][d.dataset.case-1];
    const right=Number(b.dataset.pick)===row[5];
    d.querySelectorAll('[data-pick]').forEach(a=>a.setAttribute('aria-pressed',a===b));
    d.classList.toggle('miss',!right);
    d.querySelector('[role=status]').textContent=(right?'答对了。':'应选“'+row[3+row[5]]+'”。')+row[6];
  });
  main.addEventListener('input',e=>{
    if(e.target.matches('.oral textarea'))draft.set(e.target.dataset.draft,e.target.value);
  });

  function oralCard(l) {
    const [page,...points]=l.oral;
    return `<details class="oral"><summary>${l.ask}</summary>
      <div><textarea aria-label="${l.title}口答草稿" data-draft="${l.id}" placeholder="口答草稿" rows="3">${esc(draft.get(l.id))}</textarea>
      <details><summary>对照要点 · 第 ${page} 页</summary>
      ${points.map(point=>`<label><input type="checkbox"><span>${point}</span></label>`).join('')}
      <output aria-live="polite">0 / ${points.length}</output></details></div></details>`;
  }
  main.addEventListener('change',e=>{
    const card=e.target.closest('.oral');
    if(card)card.querySelector('output').textContent=card.querySelectorAll('input:checked').length+' / '+card.querySelectorAll('input').length;
  });
  function viewLesson(l){
    const next=lessons[l.chapter];
    return `<article class="chapter">
     <a href="#/overview">← 目录</a><small>${l.source}</small>
     <h1>${l.title}</h1><p class="chapter-lead">${l.lead}</p>
     <nav aria-label="互动练习">${labLinks(l)}</nav>
     ${l.id==='yinyang'?reader.year():''}
     ${reader.example(l.id)}
     ${l.id==='yinyang'?reader.scale():''}
     ${['liuyin','sizhen','prevention'].includes(l.id)?'<a class="text-link" href="#/year">四季图卷 →</a>':''}
     ${pointCases(l)}
     ${oralCard(l)}
     <footer><button class="btn" data-action="start-lesson-practice" data-lesson="${l.id}">随堂练习 · 6 题</button>
      <a href="#/${next?'learn/'+next.id:'exam'}">${next?next.title:'整卷考试'} →</a></footer>
     <p class="source-note">传统理论示例，仅供学习。</p>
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

    </div>
    <section class="panel">
      <div class="bank-filters">
        <label class="field"><span>知识点</span><select data-filter="lesson">${selectOptions([['all', '全部知识点']].concat(lessons.map(l => [l.id, l.title])), bankFilters.lesson)}</select></label>
        <label class="field"><span>题型</span><select data-filter="kind">${selectOptions([['all', '全部题型'], ['single', '单选'], ['multiple', '多选'], ['truefalse', '判断']], bankFilters.kind)}</select></label>
        <label class="field"><span>难度</span><select data-filter="difficulty">${selectOptions([['all', '全部难度'], ['1', '基础'], ['2', '进阶'], ['3', '挑战']], bankFilters.difficulty)}</select></label>
        <label class="field"><span>作答状态</span><select data-filter="pool">${selectOptions([['all', '全部题目'], ['unseen', '未作答'], ['wrong', '待复习错题'], ['done', '已作答']], bankFilters.pool)}</select></label>
        <label class="field"><span>训练题数</span><select data-filter="count">${selectOptions([['5', '5 题'], ['10', '10 题'], ['15', '15 题'], ['all', '全部']], bankFilters.count)}</select></label>
        <button class="btn" data-action="start-bank">开始练习</button>
      </div>
      <div class="bank-toolbar">
        <span>当前筛选：<strong id="bankCount">${list.length}</strong> 题 / 题库共 ${C.questions.length} 题</span>
        <span class="muted-text">多选全对得分</span>
      </div>
      <div class="q-list" id="bankList">${bankRows(list)}</div>
    </section>`;
  }

  function bankRows(list) {
    if (!list.length) return '<div class="empty-panel"><p>没有符合条件的题目</p></div>';
    return list.map(q => {
      const st = questionStatus(q.id);
      const teacherAns = state.settings.teacher ? `<span class="pill gold">答案 ${q.answerKey.correctOptionIds.join('')}</span>` : '';
      return `<div class="q-row">
        <div class="q-row-main">
          <div class="q-meta"><span>${KIND[q.kind]}</span><span>${esc(lessonTitle(q.lessonId))}</span><span>${DIFF[q.difficulty]}</span></div>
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
        <div><strong>${correct} / ${checkedIds.length} 题答对</strong><p>正确率 ${accuracy}%· 已检查 ${checkedIds.length}/${session.questionIds.length} 题${checkedIds.length < session.questionIds.length ? `，未作答 ${session.questionIds.length - checkedIds.length} 题` : ''}</p></div>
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
        ${pointLink(q)}
      </div>`;
    } else if (session.status === 'in_progress') {
      body = `<div class="q-actions">
        <button class="btn sm ghost" ${hints?'disabled':''} data-action="practice-hint" data-session="${session.id}" data-qid="${q.id}">${hints?"已查看":"查页码"}</button>
        <button class="btn sm" data-action="practice-check" data-session="${session.id}" data-qid="${q.id}">检查答案</button>
      </div>`;
    } else {
      body = `<div class="q-feedback"><strong>本题未作答</strong>${pointLink(q)}</div>`;
    }

    const hintBox = hints ? `<div class="hint-box"><strong>出处</strong><ul>${q.hints.slice(0, hints).map(h => `<li>${esc(h)}</li>`).join('')}</ul></div>` : '';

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
    `;
  }

  function viewExamIntro(paper) {
    const progress = paperProgress(paper.id);
    const coverage = [...new Set(paper.items.map(it => questionById[it.questionId].lessonId))];
    const bestText = progress.best ? `${progress.best.result.percent}%（${progress.best.result.score}/${progress.best.result.max} 分）` : '尚未作答';
    return `<div class="breadcrumb"><a href="#/exam">整卷考试</a><span>/</span><span>${esc(paper.title)}</span></div>
      <div class="exam-intro">
        <div class="eyebrow">${paper.items.length} 题 · ${paper.durationMin} 分钟 · ${paperPoints(paper)} 分</div>
        <h1>${esc(paper.title)}</h1>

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
        <p class="source-note">离开页面仍计时，到时自动交卷。多选全对得分。</p>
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
        <div class="panel-head"><div><h2>知识点得分</h2></div></div>
        <div class="score-bars">${Object.keys(byLesson).map(id => {
          const item = byLesson[id];
          const pct = Math.round(item.correct / item.total * 100);
          return `<a class="score-bar-row" href="#/learn/${id}"><span class="score-bar-label">${esc(lessonTitle(id))}</span><div class="mastery-bar"><span style="width:${pct}%"></span></div><strong>${item.correct}/${item.total}</strong></a>`;
        }).join('')}</div>
      </section>

      <section class="panel">
        <div class="panel-head"><div><h2>逐题解析</h2></div></div>
        <div class="result-list">${r.items.map((it, i) => `<article class="result-item ${it.correct ? 'correct' : 'wrong'}">
          <div class="result-item-head"><span class="q-index">第 ${i + 1} 题</span><span class="pill">${KIND[it.kind]}</span><span class="pill">${DIFF[it.difficulty]}</span><span class="pill ${it.correct ? 'good' : 'warn'}">${it.correct ? '答对' : '答错'}</span><span class="q-points">${it.pointsAwarded} / ${it.points} 分</span></div>
          <h3 class="q-stem">${esc(it.stem)}</h3>
          <div class="result-answer">
            <p><strong>你的选择：</strong>${esc(answerText(it.qid, it.chosen, it.options))}</p>
            <p><strong>正确答案：</strong>${esc(answerText(it.qid, it.answerKey, it.options))}</p>
            <p><strong>解析：</strong>${esc(it.explanation.summary)}</p>
            ${it.explanation.steps && it.explanation.steps.length ? `<ol>${it.explanation.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
            ${pointLink(questionById[it.qid])}
          </div>
        </article>`).join('')}</div>
      </section>
      `;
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
        <div><div class="q-meta"><span>${KIND[item.q.kind]}</span><span>${esc(lessonTitle(item.q.lessonId))}</span></div>
        <p class="q-stem">${esc(item.q.stem)}</p></div>
        <span class="pill ${item.m.resolved ? 'good' : 'warn'}">${item.m.resolved ? '已解决' : `错 ${item.m.count} 次`}</span>
      </summary>
      <div class="mistake-body">
        <p><strong>正确答案：</strong>${esc(answerText(item.q.id, item.q.answerKey.correctOptionIds))}</p>
        <p><strong>解析：</strong>${esc(item.q.explanation.summary)}</p>
        <p class="muted-text">最近出错：${fmtDate(item.m.lastAt)}${item.m.blank ? ' · 当时未作答' : ''}</p>
        <div class="hero-actions">
          <button class="btn sm ghost" data-action="retry-one" data-qid="${item.q.id}">重练这题</button>
          ${pointLink(item.q)}
        </div>
      </div>
    </details>`;

    return `<div class="page-head">
      <h1>错题本</h1>

      <div class="hero-actions">
        ${unresolved.length ? `<button class="btn" data-action="retry-mistakes">重练全部待复习（${unresolved.length}）</button>` : '<span class="pill good">当前没有待复习错题</span>'}
        <a class="btn ghost" href="#/bank">去题库筛题</a>
      </div>
    </div>
    <section class="panel">
      <div class="panel-head"><div><h2>待复习</h2></div><span class="pill warn">${unresolved.length} 题</span></div>
      <div class="mistake-list">${unresolved.length ? unresolved.map(row).join('') : '<div class="empty-panel"><p>暂无待复习错题</p></div>'}</div>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>已解决</h2></div><span class="pill muted">${resolved.length} 题</span></div>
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
      <div class="panel-head"><div><h2>整卷成绩</h2></div></div>
      ${exams.length ? `<div class="table-wrap"><table class="data-table"><thead><tr><th>试卷</th><th>分数</th><th>正确率</th><th>用时</th><th>交卷时间</th><th></th></tr></thead><tbody>
        ${exams.map(a => `<tr><td>${esc(a.paperTitle)}</td><td>${a.result.score} / ${a.result.max}</td><td>${a.result.percent}%</td><td>${Math.max(1, Math.round((a.submittedAt - a.startedAt) / 60000))} 分钟</td><td>${fmtDate(a.submittedAt)}${a.autoSubmitted ? ' · 自动' : ''}</td><td><a class="text-link" href="#/result/${a.id}">查看解析</a></td></tr>`).join('')}
      </tbody></table></div>` : '<div class="empty-panel"><p>还没有整卷成绩。<a class="text-link" href="#/exam/diagnostic">入门测验卷</a>。</p></div>'}
    </section>

    <section class="panel">
      <div class="panel-head"><div><h2>专项训练记录</h2></div></div>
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
  function viewTeacher() {
    if (!state.settings.teacher) {
      return `<div class="page-head"><h1>教师工作台</h1></div>
        <div class="panel empty-panel"><button class="btn" data-action="enable-teacher">开启教师模式</button></div>`;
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
      <td>${esc(q.stem)}</td><td>${esc(lessonTitle(q.lessonId))}</td><td>${KIND[q.kind]}</td><td>${DIFF[q.difficulty]}</td>
      <td>${esc(q.answerKey.correctOptionIds.join(''))}</td><td>${usage[q.id] || 0} 套卷</td><td><span class="pill muted">${esc(q.reviewStatus)}</span></td><td>第 ${q.source.page} 页</td>
    </tr>`).join('');

    return `<div class="page-head">
      <h1>教师工作台</h1>
      </div>
    <div class="hero-actions"><a class="btn" href="#/year">四季图卷</a><a class="btn ghost" href="#/overview">分章图解</a></div>
    ${labs.index()}
    <details class="panel case-nav"><summary>情境辨析</summary>
      ${lessons.map(l=>`<nav aria-label="${l.title}">${l.notes.map(([term],i)=>`<a href="#/learn/${l.id}/point/${i+1}">${term}</a>`).join('')}</nav>`).join('')}
    </details>
    <section class="panel">
      <div class="panel-head"><div><h2>课堂提问</h2></div></div>
      ${lessons.map(oralCard).join('')}
    </section>
    <details class="panel"><summary>题目与答案 · ${C.questions.length} 题</summary>

      <div class="table-wrap"><table class="data-table teacher-table"><thead><tr><th>题目</th><th>知识点</th><th>题型</th><th>难度</th><th>答案</th><th>组卷次数</th><th>审校</th><th>来源</th></tr></thead><tbody>${rows}</tbody></table></div>
    </details>
    <section class="panel">
      <div class="panel-head"><div><h2>试卷</h2></div></div>
      <div class="table-wrap"><table class="data-table"><thead><tr><th>试卷</th><th>题量</th><th>总分</th><th>时长</th><th>及格线</th><th>多选规则</th></tr></thead><tbody>
        ${C.papers.map(p => `<tr><td>${esc(p.title)}</td><td>${p.items.length}</td><td>${paperPoints(p)}</td><td>${p.durationMin} 分钟</td><td>${p.passScore}%</td><td>${p.partialCredit === 'all_or_nothing' ? '全对得分' : esc(p.partialCredit)}</td></tr>`).join('')}
      </tbody></table></div>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>错题分布</h2></div></div>
      ${Object.keys(dist).length ? `<div class="dist-list">${Object.keys(dist).sort((a, b) => dist[b] - dist[a]).map(k => `<div class="dist-row"><span>${esc(k)}</span><div class="mastery-bar"><span style="width:${Math.round(dist[k] / maxDist * 100)}%"></span></div><strong>${dist[k]}</strong></div>`).join('')}</div>` : '<div class="empty-panel"><p>暂无错题</p></div>'}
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
      if (state.settings.teacher && !['lab','learn','attempt','practice','teacher'].includes(parseHash()[0])) {save();nav('teacher');return;}
      if (!state.settings.teacher && parseHash()[0]==='teacher'){save();nav('overview');return;}
      save();
      render();
    });
  }

  window.addEventListener('hashchange', render);
  applyTeacher();
  render();
})();
