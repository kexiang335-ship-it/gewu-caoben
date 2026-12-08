(function () {
  'use strict';
  const C = window.COURSE_DATA;
  const main = document.getElementById('courseMain');
  const sidebar = document.getElementById('courseSidebar');
  const toggle = document.getElementById('teacherToggle');
  const key = 'gewu-course-progress-v1';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  if (!C) { main.textContent = '课程数据未加载。'; return; }
  let teacher = false;
  let done = [];
  try { done = JSON.parse(localStorage.getItem(key) || '[]'); if (!Array.isArray(done)) done = []; } catch (_) { done = []; }
  const lessons = C.lessons;
  const find = id => lessons.find(x => x.id === id);
  const href = id => `#/lesson/${encodeURIComponent(id)}`;
  const progress = () => Math.round(done.length / lessons.length * 100);
  const save = () => { try { localStorage.setItem(key, JSON.stringify(done)); } catch (_) {} };

  function renderSidebar(active) {
    sidebar.innerHTML = `<h2><a href="#/overview" class="${active === 'overview' ? 'active' : ''}">课程总览</a></h2>
      <div class="course-meta">已完成 ${done.length} / ${lessons.length} 课</div>` +
      C.modules.map(module => `<h3>${esc(module.title)}</h3>` + module.lessons.map(id => {
        const lesson = find(id);
        return `<a href="${href(id)}" class="${active === id ? 'active' : ''} ${done.includes(id) ? 'done' : ''}">${esc(lesson.title)}</a>`;
      }).join('')).join('');
  }

  function overview() {
    return `<div class="course-hero"><div class="course-eyebrow">CLASSROOM · 中兽医学</div>
      <h1>${esc(C.title)}</h1><p>${esc(C.subtitle)}</p>
      <div class="course-meta">7 课 · 约 3.5 小时 · 面向动物医学学生与授课教师</div>
      <p>学习进度 ${progress()}% · ${done.length} / ${lessons.length} 课</p>
      <div class="course-progress" role="progressbar" aria-label="学习进度" aria-valuenow="${progress()}" aria-valuemin="0" aria-valuemax="100"><span style="width:${progress()}%"></span></div>
      <div class="course-grid">${lessons.map((lesson, i) => `<a class="course-tile" href="${href(lesson.id)}"><small>第 ${i + 1} 课 · ${lesson.minutes} 分钟 ${done.includes(lesson.id) ? '· 已完成' : ''}</small><h3>${esc(lesson.title)}</h3><span class="more">进入课堂 →</span></a>`).join('')}</div>
      <p class="course-source">${esc(C.sourceNote)} 本课程用于教学演示，不构成诊疗或处方。</p>
    </div>`;
  }

  function lessonPage(lesson) {
    const index = lessons.indexOf(lesson);
    return `<article class="course-lesson">
      <a href="#/overview" class="course-meta">← 返回课程总览</a>
      <div class="course-eyebrow">第 ${index + 1} 课 · ${lesson.minutes} 分钟</div>
      <h1>${esc(lesson.title)}</h1>
      <section class="course-block"><h2>本课目标</h2><ul>${lesson.goals.map(x => `<li>${esc(x)}</li>`).join('')}</ul></section>
      ${lesson.sections.map(s => `<section class="course-block"><h2>${esc(s.heading)}</h2><p>${esc(s.text)}</p></section>`).join('')}
      <section class="course-block"><div class="course-callout"><h2>课堂活动</h2><p>${esc(lesson.activity)}</p></div>
        <div class="teacher-note" ${teacher ? '' : 'hidden'}><h3>教师备课提示</h3><p>${esc(lesson.teacher)}</p></div></section>
      <section class="course-block"><h2>随堂练习</h2><p>选择答案后立即看到反馈；全部答对即可标记本课完成。</p>
        ${lesson.quiz.map((q, i) => `<fieldset class="quiz-question" data-q="${i}" data-answer="${q.answer}"><legend>${i + 1}. ${esc(q.q)}</legend>
          <div class="quiz-options">${q.options.map((option, j) => `<label><input type="radio" name="q${i}" value="${j}"> ${esc(option)}</label>`).join('')}</div>
          <div class="quiz-feedback" role="status" aria-live="polite"></div><input type="hidden" class="quiz-explanation" value="${esc(q.why)}"></fieldset>`).join('')}
        <button type="button" class="btn sm ghost" id="resetQuiz">重做练习</button>
      </section>
      <div class="course-actions"><button type="button" class="btn" id="completeLesson" ${done.includes(lesson.id) ? '' : 'disabled'}>${done.includes(lesson.id) ? '本课已完成 ✓' : '答对全部题目后完成本课'}</button>
        ${index > 0 ? `<a class="btn sm ghost" href="${href(lessons[index - 1].id)}">← 上一课</a>` : ''}
        ${index < lessons.length - 1 ? `<a class="btn sm ghost" href="${href(lessons[index + 1].id)}">下一课 →</a>` : ''}</div>
      <p class="course-source">参考章节：${esc(lesson.source)}。讲解与练习为重新编写，课堂示例为教学模拟；具体动物问题请由执业兽医评估。</p>
    </article>`;
  }

  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const lesson = parts[0] === 'lesson' ? find(decodeURIComponent(parts[1] || '')) : null;
    const active = lesson ? lesson.id : 'overview';
    renderSidebar(active);
    main.innerHTML = lesson ? lessonPage(lesson) : overview();
    window.scrollTo(0, 0);
  }

  toggle.addEventListener('click', () => {
    teacher = !teacher;
    toggle.setAttribute('aria-pressed', String(teacher));
    toggle.textContent = teacher ? '关闭教师备课模式' : '教师备课模式';
    document.querySelectorAll('.teacher-note').forEach(node => { node.hidden = !teacher; });
  });
  main.addEventListener('change', event => {
    if (!event.target.matches('input[type="radio"]')) return;
    const fieldset = event.target.closest('fieldset[data-q]');
    const correct = Number(event.target.value) === Number(fieldset.dataset.answer);
    fieldset.dataset.correct = String(correct);
    const feedback = fieldset.querySelector('.quiz-feedback');
    feedback.className = 'quiz-feedback ' + (correct ? 'good' : 'bad');
    feedback.textContent = (correct ? '回答正确。' : '再想一想。') + fieldset.querySelector('.quiz-explanation').value;
    const all = [...main.querySelectorAll('fieldset[data-q]')].every(node => node.dataset.correct === 'true');
    main.querySelector('#completeLesson').disabled = !all;
  });
  main.addEventListener('click', event => {
    if (event.target.id === 'resetQuiz') {
      main.querySelectorAll('input[type="radio"]').forEach(node => { node.checked = false; });
      main.querySelectorAll('fieldset[data-q]').forEach(node => { delete node.dataset.correct; node.querySelector('.quiz-feedback').textContent = ''; });
      main.querySelector('#completeLesson').disabled = true;
    }
    if (event.target.id === 'completeLesson') {
      const id = location.hash.split('/')[2];
      if (find(id) && !done.includes(id)) { done.push(id); save(); }
      route();
    }
  });
  window.addEventListener('hashchange', route);
  route();
})();
