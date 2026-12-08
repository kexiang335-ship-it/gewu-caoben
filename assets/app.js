/* 格物草本网 · 前端逻辑（无依赖静态站点） */
(function () {
  'use strict';
  const D = window.SITE_DATA;
  const app = document.getElementById('app');
  const nav = document.getElementById('siteNav');
  if (!D) { app.innerHTML = '<div class="wrap section"><p>数据未加载。</p></div>'; return; }

  /* ---------- 工具 ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function inline(s) {
    let t = esc(s);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
    t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
    return t;
  }

  function parseRow(line) {
    return line.trim().replace(/^\||\|$/g, '').split('|').map(s => s.trim());
  }

  function docMd(md) {
    return String(md).replace(/^\s*#\s+.*\r?\n/, '').replace(/^\s*\r?\n/, '');
  }

  function mdToHtml(md) {
    const lines = String(md).replace(/\r/g, '').split('\n');
    const out = [];
    let i = 0;
    const special = l => /^\s*(#{1,4}\s|>\s?|\||[-*]\s|\d+\.\s|```|---\s*$)/.test(l);
    while (i < lines.length) {
      const line = lines[i];
      if (/^\s*$/.test(line)) { i++; continue; }
      let m = line.match(/^(#{1,4})\s+(.*)$/);
      if (m) { const n = m[1].length; out.push(`<h${n}>${inline(m[2])}</h${n}>`); i++; continue; }
      if (/^\s*```/.test(line)) {
        const code = []; i++;
        while (i < lines.length && !/^\s*```/.test(lines[i])) { code.push(lines[i]); i++; }
        i++; out.push('<pre><code>' + esc(code.join('\n')) + '</code></pre>'); continue;
      }
      if (/^\s*---+\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
      if (line.trim().startsWith('|') && i + 1 < lines.length && /^\s*\|?[\s:|-]+\|?\s*$/.test(lines[i + 1])) {
        const head = parseRow(line); i += 2; const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(parseRow(lines[i])); i++; }
        out.push('<table><thead><tr>' + head.map(c => '<th>' + inline(c) + '</th>').join('') +
          '</tr></thead><tbody>' + rows.map(r => '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') +
          '</tbody></table>'); continue;
      }
      if (/^\s*>\s?/.test(line)) {
        const q = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) { q.push(lines[i].replace(/^\s*>\s?/, '')); i++; }
        out.push('<blockquote><p>' + inline(q.join(' ')) + '</p></blockquote>'); continue;
      }
      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
        out.push('<ul>' + items.map(x => '<li>' + inline(x) + '</li>').join('') + '</ul>'); continue;
      }
      if (/^\s*\d+\.\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
        out.push('<ol>' + items.map(x => '<li>' + inline(x) + '</li>').join('') + '</ol>'); continue;
      }
      const para = [line]; i++;
      while (i < lines.length && !special(lines[i]) && !/^\s*$/.test(lines[i])) { para.push(lines[i]); i++; }
      out.push('<p>' + inline(para.join(' ').trim()) + '</p>');
    }
    return out.join('\n');
  }

  const sectionHead = (label, title, desc) => `
    <div class="section-head">
      <div class="section-label">${esc(label)}</div>
      <h2 class="section-title">${esc(title)}</h2>
      ${desc ? `<p class="section-desc">${esc(desc)}</p>` : ''}
    </div>`;

  /* ---------- 页面 ---------- */
  function home() {
    const featured = D.articles.slice(0, 3);
    const recipes = [D.recipes.find(r => r.species === '犬'), D.recipes.find(r => r.species === '猫'), D.recipes[8]].filter(Boolean);
    return `
    <section class="hero">
      <div class="wrap hero-inner">
        <div>
          <div class="hero-kicker">TRADITIONAL CHINESE VETERINARY MEDICINE · 格物致知</div>
          <h1>格物<em>草本</em>网</h1>
          <p class="hero-tagline">中兽医宠物食养知识库</p>
          <p class="lead">以现代营养标准守住安全底线，以中兽医的整体观与辨证论治照顾每一个个体差异。把散落的食谱、营养成分、生理病理与药膳典籍，整理成一册可查、可读、可用的犬猫食养档案。</p>
          <div class="hero-actions">
            <a class="btn" href="#/recipes">浏览鲜食食谱 →</a>
            <a class="btn ghost" href="#/theory">了解辨证食养</a>
          </div>
        </div>
        <aside class="hero-aside">
          <h3>一页导读</h3>
          <div class="hero-quote">「上工治未病。」<br>食养先于药治，辨证先于进补。<span>——《黄帝内经》意</span></div>
          <div class="mini">本站按「物种 → 年龄 → 品种」整理鲜食方案，附食材营养表与辨证食养导论。所有配方均需按体重与体况核算，补充剂不可省略。</div>
        </aside>
      </div>
    </section>
    <div class="wrap">
      <section class="recipe-promo" aria-label="最新食谱">
        <div><span class="tag gold">当前版 · 17 份</span><h2>最新 Word 食谱已转为 Markdown</h2>
        <p>按犬猫、年龄段和品种在线阅读；每份都可直接下载 Markdown 文件。</p></div>
        <a class="btn" href="#/recipes">查看全部 17 份 →</a>
      </section>
      <section class="recipe-promo" aria-label="中兽医学课堂">
        <div><span class="tag gold">教学新功能 · 7 课</span><h2>中兽医学课堂</h2>
        <p>章节导学、课堂活动、即时练习、学习进度与教师备课提示。</p></div>
        <a class="btn" href="course.html">进入课堂 →</a>
      </section>
      <div class="stats">
        <div class="stat"><strong>${D.recipes.length}</strong><span>犬猫鲜食方案</span></div>
        <div class="stat"><strong>${D.nutrition.length}</strong><span>食材营养资料</span></div>
        <div class="stat"><strong>${D.books.length}</strong><span>典籍与参考书</span></div>
        <div class="stat"><strong>${D.articles.length}</strong><span>辨证食养导论</span></div>
      </div>
      <section class="section">
        ${sectionHead('START HERE', '从这里开始', '四条路径，按需取用。')}
        <div class="grid cols-4">
          <a class="card feature-card" href="#/recipes"><div class="card-icon">食</div><h3>鲜食食谱</h3><p>按犬猫、年龄段与品种查找配方，含本地化替换与禁忌提示。</p><span class="more">查看方案 →</span></a>
          <a class="card feature-card" href="#/nutrition"><div class="card-icon">营</div><h3>食材营养</h3><p>南京本地可采购食材的每 100 g 营养数据，替换食材前先查这里。</p><span class="more">查看数据 →</span></a>
          <a class="card feature-card" href="#/theory"><div class="card-icon">辨</div><h3>辨证食养</h3><p>四气五味、体质辨识、脏腑调养——理解「为什么这样吃」。</p><span class="more">阅读导论 →</span></a>
          <a class="card feature-card" href="#/library"><div class="card-icon">典</div><h3>典籍库</h3><p>药膳典籍与兽医教材目录，追溯理论出处与原始资料。</p><span class="more">进入典籍库 →</span></a>
        </div>
      </section>
      <section class="section compact">
        ${sectionHead('THEORY', '辨证食养导论', '以中兽医视角，理解犬猫食养的底层逻辑。')}
        <div class="grid cols-3">${featured.map(a => articleCard(a)).join('')}</div>
      </section>
      <section class="section compact">
        ${sectionHead('RECIPES', '常用鲜食方案', '选一份配方之前，请先核对体重、热量与补充剂。')}
        <div class="grid cols-3">${recipes.map(r => recipeCard(r)).join('')}</div>
      </section>
      <div class="warning">
        <strong>重要提示</strong>
        网上流传的「狗饭食谱」绝大多数不合格；不存在「AAFCO 认证食谱」。本站仅收录有明确标准依据的配方，且所有内容不构成诊疗或营养处方。幼龄、孕哺、老年及患病个体，调整饮食前请咨询执业兽医。
      </div>
    </div>`;
  }

  function articleCard(a) {
    return `<a class="card article-card" href="#/theory/${encodeURIComponent(a.id)}">
      <div class="meta tag">辨证食养</div><h3>${esc(a.title)}</h3><p>${esc(a.excerpt)}</p><span class="more">阅读全文 →</span></a>`;
  }
  function recipeCard(r) {
    return `<article class="card recipe-card">
      <div class="meta">当前版 · ${esc(r.species)} · ${esc(r.age)} · ${esc(r.breed)}</div>
      <h3>${esc(r.title)}</h3><p>${esc(r.excerpt)}</p>
      <div class="card-actions"><a class="more" href="#/recipes/${encodeURIComponent(r.id)}">在线阅读 →</a>
      ${r.download ? `<a class="more" href="${esc(r.download)}" download>下载 Markdown ↓</a>` : ''}</div>
    </article>`;
  }

  function theory() {
    return `<div class="wrap section">
      ${sectionHead('TCVM THEORY', '辨证食养', '中兽医的整体观与辨证论治，回答「同一份配方，为什么适合它而不适合它」。')}
      <div class="grid cols-2">${D.articles.map(a => articleCard(a)).join('')}</div>
      <div class="lock-note">以上导论为知识梳理，不构成诊断、处方或营养处方。具体个体的体质判断与食养方案，请咨询执业中兽医。</div>
    </div>`;
  }

  function recipes() {
    const breeds = [...new Set(D.recipes.map(r => r.breed))];
    return `<div class="wrap section">
      ${sectionHead('FRESH FOOD', '最新食谱 · 17 份 Word 转 Markdown', '直接来自「中药食养/食谱」目录当前版 Word 文件。按物种、年龄段与品种筛选，点击在线阅读或下载 Markdown。')}
      <div class="recipe-promo small"><div><strong>当前版总说明</strong><p>了解版本、资料来源和使用限制。</p></div><a class="btn sm ghost" href="#/recipes/guide">阅读总说明 →</a><a class="btn sm ghost" href="content/recipes/guide.md" download>下载总说明 ↓</a></div>
      <div class="filters">
        <div class="field"><label>物种</label><select id="fSpecies"><option value="">全部</option><option value="犬">犬</option><option value="猫">猫</option></select></div>
        <div class="field"><label>年龄段</label><select id="fAge"><option value="">全部</option><option value="幼">幼年</option><option value="成">成年</option><option value="老年">老年</option></select></div>
        <div class="field"><label>品种</label><select id="fBreed"><option value="">全部</option>${breeds.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join('')}</select></div>
        <div class="field"><label>关键词</label><input id="fText" type="search" placeholder="搜索配方内容"></div>
        <div class="result-count" id="fCount"></div>
      </div>
      <div class="grid cols-3" id="recipeGrid"></div>
      <div class="lock-note">「不存在 AAFCO 认证食谱」。替换食材会改变营养构成，必须按营养成分表重新计算，不能只改名字、不改克数。</div>
    </div>`;
  }

  function applyRecipeFilters() {
    const grid = document.getElementById('recipeGrid');
    if (!grid) return;
    const sp = document.getElementById('fSpecies').value;
    const ag = document.getElementById('fAge').value;
    const br = document.getElementById('fBreed').value;
    const tx = document.getElementById('fText').value.trim().toLowerCase();
    const list = D.recipes.filter(r =>
      (!sp || r.species === sp) && (!ag || r.age.includes(ag)) && (!br || r.breed === br) &&
      (!tx || (r.title + r.content).toLowerCase().includes(tx))
    );
    document.getElementById('fCount').textContent = `共 ${list.length} 份`;
    grid.innerHTML = list.length ? list.map(r => recipeCard(r)).join('') : '<p class="search-empty">没有符合条件的配方，试试放宽筛选。</p>';
  }

  function nutrition() {
    return `<div class="wrap section">
      ${sectionHead('NUTRITION', '食材营养成分', '每 100 g 可食部、生鲜状态为主。替换食材前，先在这里核对数据。')}
      <div class="grid cols-2">${D.nutrition.map(n => `<a class="card" href="#/nutrition/${encodeURIComponent(n.id)}">
        <div class="meta tag gold">食材营养</div><h3>${esc(n.title)}</h3><p>${esc(n.excerpt)}</p><span class="more">查看数据 →</span></a>`).join('')}</div>
      <div class="lock-note">数据出自《中国食物成分表（第 6 版）》等来源，明确声明不得用于商业目的。不同来源数值不可混用；做配方时以同一来源的同一条目为准。</div>
    </div>`;
  }

  function library(group) {
    const groups = [...new Set(D.books.map(b => b.group))];
    const list = group ? D.books.filter(b => b.group === group) : D.books;
    return `<div class="wrap section">
      ${sectionHead('LIBRARY', '典籍与参考书库', '药膳典籍与宠物生理病理教材目录。原书为扫描件， OCR 文本可能存在识别误差，请以原始资料为准。')}
      <div class="filters" style="gap:8px">
        <a class="btn sm ${group ? 'ghost' : ''}" href="#/library">全部</a>
        ${groups.map(g => `<a class="btn sm ${group === g ? '' : 'ghost'}" href="#/library/${encodeURIComponent(g)}">${esc(g)}</a>`).join('')}
      </div>
      <div class="grid cols-3">${list.map(bookCard).join('')}</div>
      <div class="lock-note">本站仅登记典籍目录与元数据，未嵌入 OCR 全文。需要查阅原始资料时，请回到「中药食养」目录下对应书籍库。</div>
    </div>`;
  }
  function bookCard(b) {
    return `<div class="card book-card">
      <span class="tag gold">${esc(b.group)}</span>
      <h3>${esc(b.title)}</h3>
      <div class="book-meta">${esc(b.category)} ｜ 整理文本约 ${b.sizeKB} KB</div>
    </div>`;
  }

  function about() {
    return `<div class="wrap section">
      ${sectionHead('ABOUT', '关于本站', '格物草本网是一份中兽医宠物食养的资料整理与知识分享站点。')}
      <div class="about-grid">
        <div class="about-box">
          <h3>站点定位</h3>
          <p>把「中药食养」目录下的散落资料，整理成一册可查、可读、可用的犬猫食养档案：</p>
          <ul>
            <li>以 AAFCO / FEDIAF 等现代营养标准守住安全底线；</li>
            <li>以中兽医整体观、四气五味与辨证论治处理个体差异；</li>
            <li>以「治未病」为理念，强调食养先于药治。</li>
          </ul>
        </div>
        <div class="about-box">
          <h3>资料构成</h3>
          <ul>
            <li>${D.recipes.length} 份犬猫鲜食方案（按物种 / 年龄 / 品种）；</li>
            <li>${D.nutrition.length} 份食材营养资料；</li>
            <li>${D.books.length} 部典籍与兽医教材目录；</li>
            <li>${D.articles.length} 篇辨证食养导论。</li>
          </ul>
          <p style="font-size:13px;color:var(--ink-soft)">资料整理日期：2026-12-08。原资料来自「中药食养」目录，OCR 文本可能存在识别误差。</p>
        </div>
      </div>
      <div class="warning">
        <strong>免责声明</strong>
        本站内容仅作资料整理与知识分享，不构成诊疗、处方或营养处方。自制饮食前应咨询执业兽医；有疾病、妊娠/哺乳、生长期、老年期个体尤须如此。出现持续呕吐腹泻、血尿、黄疸、呼吸困难、明显疼痛或精神沉郁，请立即就医。
      </div>
    </div>`;
  }

  function docLayout(items, active, title, kicker, content, back) {
    return `<div class="wrap section">
      <div class="doc-layout">
        <aside class="doc-sidebar">
          <h4>${esc(kicker)}</h4>
          ${items.map(it => `<a href="${it.href}" class="${it.id === active ? 'active' : ''}">${esc(it.label)}</a>`).join('')}
        </aside>
        <article class="doc">
          <a class="doc-back" href="${back}">← 返回列表</a>
          <h1>${esc(title)}</h1>
          <div class="doc-kicker">${esc(kicker)} · 格物草本网</div>
          <div class="prose">${content}</div>
        </article>
      </div>
    </div>`;
  }

  function articleDoc(id) {
    const a = D.articles.find(x => x.id === id);
    if (!a) return notFound();
    return docLayout(D.articles.map(x => ({ id: x.id, href: '#/theory/' + encodeURIComponent(x.id), label: x.title })),
      a.id, a.title, '辨证食养', mdToHtml(docMd(a.content)), '#/theory');
  }
  function recipeDoc(id) {
    if (id === 'guide') {
      return docLayout([], id, '猫犬食养食谱库 · 总说明', '食谱当前版',
        mdToHtml(docMd(D.recipeGuide)), '#/recipes');
    }
    const r = D.recipes.find(x => x.id === id);
    if (!r) return notFound();
    const download = r.download ? `<p><a class="btn sm ghost" href="${esc(r.download)}" download>下载 Markdown</a></p>` : '';
    return docLayout(D.recipes.map(x => ({ id: x.id, href: '#/recipes/' + encodeURIComponent(x.id), label: `${x.species}·${x.age}·${x.breed}` })),
      r.id, r.title, `${r.species} / ${r.age} / ${r.breed}`, download + mdToHtml(docMd(r.content)), '#/recipes');
  }
  function nutritionDoc(id) {
    const n = D.nutrition.find(x => x.id === id);
    if (!n) return notFound();
    return docLayout(D.nutrition.map(x => ({ id: x.id, href: '#/nutrition/' + encodeURIComponent(x.id), label: x.title })),
      n.id, n.title, '食材营养', mdToHtml(docMd(n.content)), '#/nutrition');
  }
  function notFound() {
    return `<div class="wrap section" style="text-align:center"><h2 class="section-title">没有找到这个页面</h2><p><a class="btn" href="#/home">返回首页</a></p></div>`;
  }

  /* ---------- 路由 ---------- */
  function route() {
    const hash = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    const parts = hash.split('/').filter(Boolean);
    let html, key = 'home';
    switch (parts[0]) {
      case '':
      case 'home': html = home(); break;
      case 'theory': html = parts[1] ? articleDoc(parts[1]) : theory(); key = 'theory'; break;
      case 'recipes': html = parts[1] ? recipeDoc(parts[1]) : recipes(); key = 'recipes'; break;
      case 'nutrition': html = parts[1] ? nutritionDoc(parts[1]) : nutrition(); key = 'nutrition'; break;
      case 'library': html = library(parts[1] || ''); key = 'library'; break;
      case 'about': html = about(); key = 'about'; break;
      default: html = notFound();
    }
    app.innerHTML = html;
    document.querySelectorAll('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === key));
    nav.classList.remove('open');
    closeSearch();
    if (parts[0] === 'recipes' && !parts[1]) applyRecipeFilters();
    window.scrollTo(0, 0);
  }

  /* ---------- 筛选事件（委托） ---------- */
  document.addEventListener('change', (e) => {
    if (['fSpecies', 'fAge', 'fBreed'].includes(e.target.id)) applyRecipeFilters();
  });
  document.addEventListener('input', (e) => { if (e.target.id === 'fText') applyRecipeFilters(); });

  /* ---------- 搜索 ---------- */
  const panel = document.getElementById('searchPanel');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  const index = [];
  D.articles.forEach(a => index.push({ kind: '辨证食养', title: a.title, text: a.content, href: '#/theory/' + encodeURIComponent(a.id) }));
  D.recipes.forEach(r => index.push({ kind: '鲜食食谱', title: r.title, text: `${r.species} ${r.age} ${r.breed} ${r.content}`, href: '#/recipes/' + encodeURIComponent(r.id) }));
  if (D.recipeGuide) index.push({ kind: '食谱说明', title: '猫犬食养食谱库 · 总说明', text: D.recipeGuide, href: '#/recipes/guide' });
  D.nutrition.forEach(n => index.push({ kind: '食材营养', title: n.title, text: n.content, href: '#/nutrition/' + encodeURIComponent(n.id) }));
  D.books.forEach(b => index.push({ kind: '典籍', title: b.title, text: `${b.group} ${b.category}`, href: '#/library' }));
  D.sourceNotes.forEach(n => index.push({ kind: '资料说明', title: n.title, text: n.content, href: '#/about' }));

  function runSearch() {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.innerHTML = '<div class="search-empty">输入关键词以搜索全站资料</div>'; return; }
    const hits = index.filter(x => (x.title + x.text).toLowerCase().includes(q));
    results.innerHTML = hits.length ? hits.slice(0, 20).map(h => {
      const pos = h.text.toLowerCase().indexOf(q);
      const snip = pos >= 0 ? h.text.slice(Math.max(0, pos - 20), pos + 40).replace(/\s+/g, ' ') : '';
      return `<a class="search-result" href="${h.href}"><span class="kind">${esc(h.kind)}</span><span class="title">${esc(h.title)}</span><span class="snippet">${esc(snip)}…</span></a>`;
    }).join('') + (hits.length > 20 ? `<div class="search-empty">还有 ${hits.length - 20} 条结果，请缩小关键词</div>` : '')
      : '<div class="search-empty">没有找到相关资料</div>';
  }
  function openSearch() { panel.hidden = false; input.focus(); runSearch(); }
  function closeSearch() { panel.hidden = true; }
  document.getElementById('searchOpen').addEventListener('click', openSearch);
  document.getElementById('searchClose').addEventListener('click', closeSearch);
  input.addEventListener('input', runSearch);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeSearch();
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
  });
  document.getElementById('menuToggle').addEventListener('click', () => nav.classList.toggle('open'));

  window.addEventListener('hashchange', route);
  route();
})();
