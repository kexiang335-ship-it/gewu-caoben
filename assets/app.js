/* 格物草本网 · 前端逻辑（无依赖静态站点） */
(function () {
  'use strict';
  const D = window.SITE_DATA;
  const W = window.WELLNESS_DATA;
  const app = document.getElementById('app');
  const nav = document.getElementById('siteNav');
  if (!D || !W) { app.innerHTML = '<div class="wrap section"><p>数据未加载。</p></div>'; return; }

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

  const KICKER_ICONS = {
    '观察': 'leaf', '留意': 'paw-print', '保健方向': 'shield-check', '深入': 'book-open',
    '理论': 'flower-2', '食谱': 'soup', '营养': 'salad', '指南': 'compass', '典籍': 'book-open', '核查': 'scale', '关于': 'sprout'
  };

  function sectionHead(title, desc, kicker) {
    const ico = kicker ? KICKER_ICONS[kicker] : null;
    return `<div class="section-head">
      ${kicker ? `<div class="section-kicker">${ico ? `<span class="kicker-ico"><img src="assets/icons/${ico}.svg" alt="" width="16" height="16"></span>` : ''}${esc(kicker)}</div>` : ''}
      <h2 class="section-title">${esc(title)}</h2>
      ${desc ? `<p class="section-desc">${esc(desc)}</p>` : ''}
    </div>`;
  }

  function mediaCard({ href, glyph, icon, eyebrow, title, desc, more, extra, external }) {
    const badge = icon
      ? `<span class="card-glyph"><img src="assets/icons/${icon}.svg" alt="" width="24" height="24"></span>`
      : `<span class="card-glyph">${esc(glyph)}</span>`;
    const body = `<div class="card-top">${badge}<span class="card-eyebrow">${esc(eyebrow)}</span></div>
      <div class="card-body"><h3>${esc(title)}</h3>${desc ? `<p>${esc(desc)}</p>` : ''}${extra || ''}${more ? `<span class="more">${esc(more)}</span>` : ''}</div>`;
    if (!href) return `<article class="card">${body}</article>`;
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a class="card" href="${esc(href)}"${attrs}>${body}</a>`;
  }

  function sourceLinks(ids) {
    return `<div class="source-links"><strong>资料依据</strong>${ids.map(id => W.sources.find(x => x.id === id)).filter(Boolean).map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a>`).join('')}</div>`;
  }

  /* ---------- 页面 ---------- */
  function home() {
    const featured = D.articles.slice(0, 3);
    const recipes = [D.recipes.find(r => r.species === '犬'), D.recipes.find(r => r.species === '猫'), D.recipes[8]].filter(Boolean);
    return `
    <section class="hero">
      <svg class="hero-botanical" viewBox="0 0 220 220" fill="none" aria-hidden="true">
        <g stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M110 200V40"/>
          <path d="M110 168c-26-8-44-30-50-60 28 6 46 30 50 60Z"/>
          <path d="M110 168c26-8 44-30 50-60-28 6-46 30-50 60Z"/>
          <path d="M110 126c-22-7-38-26-43-52 24 5 40 26 43 52Z"/>
          <path d="M110 126c22-7 38-26 43-52-24 5-40 26-43 52Z"/>
          <path d="M110 86c-17-6-30-21-34-42 19 4 32 21 34 42Z"/>
          <path d="M110 86c17-6 30-21 34-42-19 4-32 21-34 42Z"/>
          <circle cx="110" cy="34" r="6"/>
        </g>
      </svg>
      <div class="wrap hero-inner">
        <div class="hero-copy">
          <div class="hero-kicker">格物草本网 · 犬猫日常养护</div>
          <h1>中药<span class="hero-x">×</span>宠物保健</h1>
          <p class="hero-tagline">先看表现，再了解养护方向</p>
          <p class="lead">从便便、活动力、皮肤和关节等日常变化出发，读懂五类保健方向与产品成分。记录变化、及时就医，再和兽医讨论是否需要草本产品。</p>
          <div class="hero-actions">
            <a class="btn" href="#/symptoms">从常见表现开始 →</a>
            <a class="btn ghost" href="#/series">查看五大保健系列</a>
          </div>
        </div>
        <aside class="hero-aside">
          <div class="hero-aside-head">养宠人阅读顺序</div>
          <ol class="steps">
            <li><span class="step-no">01</span><div><strong>观察变化</strong><p>记录便便、食欲、体重与活动力的日常起伏。</p></div></li>
            <li><span class="step-no">02</span><div><strong>了解方向</strong><p>对照五大保健系列，知道每一类的养护重点。</p></div></li>
            <li><span class="step-no">03</span><div><strong>核对产品</strong><p>看标签、成分与适用对象，分辨资料与自述。</p></div></li>
            <li><span class="step-no">04</span><div><strong>咨询兽医</strong><p>用药、幼龄、妊娠或已患病时，先让兽医判断。</p></div></li>
          </ol>
          <p class="mini">“亚健康自查”只整理观察线索，不判断体质或疾病。</p>
        </aside>
      </div>
    </section>

    <section class="band">
      <div class="wrap">
        ${sectionHead('先从日常表现看起', '选择最接近的变化，了解该记录什么、何时需要就医。', '观察')}
        <div class="grid cols-3">${W.symptoms.map(s => symptomCard(s)).join('')}</div>
      </div>
    </section>

    <section class="wrap section">
      ${sectionHead('五大宠物中药保健系列', '每个方向都说明日常场景、传统草本思路和可核查的产品参考。', '保健方向')}
      <div class="grid cols-3">${W.series.map(s => seriesCard(s)).join('')}</div>
      <p class="source-intro">内容按中国官方文件、兽医指南、兽医科普和品牌说明区分来源。<a href="#/sources">查看资料依据与核查方法 →</a></p>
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
      <section class="recipe-promo small" aria-label="养护指南">
        <div><span class="tag gold">指南</span><h2>就医指引 · 四季养护 · 常见问题 · 术语</h2>
        <p>拿不准严不严重时，先看养护指南再决定观察还是就医。</p></div>
        <a class="btn sm" href="#/guides">打开养护指南 →</a>
      </section>
      <div class="stats">
        <div class="stat"><strong>${D.recipes.length}</strong><span>犬猫鲜食方案</span></div>
        <div class="stat"><strong>${D.nutrition.length}</strong><span>食材营养资料</span></div>
        <div class="stat"><strong>${D.books.length}</strong><span>典籍与参考书</span></div>
        <div class="stat"><strong>${D.articles.length}</strong><span>辨证食养导论</span></div>
      </div>
    </div>

    <section class="band">
      <div class="wrap">
        ${sectionHead('继续阅读专业资料', '鲜食食谱、食材数据和中兽医导论供深入学习。', '深入')}
        <div class="grid cols-4">
          ${mediaCard({ href: '#/recipes', icon: 'soup', eyebrow: '鲜食食谱', title: '鲜食食谱', desc: '按犬猫、年龄段与品种查找配方，含本地化替换与禁忌提示。', more: '查看方案 →' })}
          ${mediaCard({ href: '#/nutrition', icon: 'salad', eyebrow: '食材营养', title: '食材营养', desc: '南京本地可采购食材的每 100 g 营养数据，替换食材前先查这里。', more: '查看数据 →' })}
          ${mediaCard({ href: '#/theory', icon: 'flower-2', eyebrow: '辨证食养', title: '辨证食养', desc: '四气五味、体质辨识、脏腑调养——理解「为什么这样吃」。', more: '阅读导论 →' })}
          ${mediaCard({ href: '#/library', icon: 'book-open', eyebrow: '典籍库', title: '典籍库', desc: '药膳典籍与兽医教材目录，追溯理论出处与原始资料。', more: '进入典籍库 →' })}
        </div>
      </div>
    </section>

    <section class="wrap section">
      ${sectionHead('辨证食养导论', '以中兽医视角，理解犬猫食养的底层逻辑。', '理论')}
      <div class="grid cols-3">${featured.map(a => articleCard(a)).join('')}</div>
    </section>

    <section class="wrap section compact">
      ${sectionHead('常用鲜食方案', '选一份配方之前，请先核对体重、热量与补充剂。', '食谱')}
      <div class="grid cols-3">${recipes.map(r => recipeCard(r)).join('')}</div>
    </section>

    <div class="wrap">
      <div class="warning">
        <strong>关于食谱</strong>
        网上流传的「狗饭食谱」绝大多数不合格，也不存在「AAFCO 认证食谱」。本站只收录有明确标准依据的配方，并按体重、热量表逐项核对；替换食材需重算营养，幼龄、孕哺、老年及患病个体请先咨询兽医。
      </div>
    </div>`;
  }

  function symptomCard(s) {
    const rel = W.series.find(x => x.id === s.series);
    return mediaCard({ href: '#/symptoms/' + s.id, glyph: rel ? rel.icon : '察', eyebrow: '观察线索', title: s.title, desc: s.observe, more: '如何观察 →' });
  }

  function seriesCard(s) {
    return mediaCard({ href: '#/series/' + s.id, glyph: s.icon, eyebrow: '保健方向', title: s.title, desc: s.need, more: '了解方向与产品参考 →' });
  }

  const SIGNAL_GLYPH = { water: '水', dental: '齿', ear: '耳', eye: '目', resp: '息', weight: '衡', vomit: '呕', behavior: '行', senior: '老' };

  function extraSignalCard(sig) {
    return mediaCard({ glyph: SIGNAL_GLYPH[sig.id] || '察', eyebrow: sig.tag, title: sig.title, desc: sig.observe, extra: `<div class="card-note">${esc(sig.alert)}</div>` });
  }

  function symptoms() {
    return `<div class="wrap section">${sectionHead('宠物亚健康常见表现', '这是一份观察清单，不是诊断工具。选一个表现，查看记录重点与就医提醒。', '观察')}
      <div class="warning"><strong>先排除急症</strong>${esc(W.urgent)}</div>
      <div class="grid cols-3">${W.symptoms.map(symptomCard).join('')}</div>
      <div class="lock-note">观察时可记下开始日期、持续时间、频率与体重变化，必要时拍照或录视频供兽医参考。<a href="#/guides/urgent">查看就医指引 →</a></div>
    </div>
    <section class="band"><div class="wrap">
      ${sectionHead('更多需要留意的信号', '这些表现不直接对应某一款产品，多数情况下应优先就医或做检查，而不是自行调理。', '留意')}
      <div class="grid cols-3">${W.extraSignals.map(extraSignalCard).join('')}</div>
    </div></section>`;
  }

  function symptomDetail(id) {
    const s = W.symptoms.find(x => x.id === id);
    if (!s) return notFound();
    const related = W.series.find(x => x.id === s.series);
    const guide = W.observations[id];
    return `<div class="wrap section wellness-detail"><a class="doc-back" href="#/symptoms">← 返回亚健康自查</a>
      <div class="section-label">观察线索</div><h1>${esc(s.title)}</h1>
      <div class="about-box"><h2>先记录这些变化</h2><p>${esc(s.observe)}</p><ul>${guide.log.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="about-box"><h2>先做什么</h2><p>${esc(guide.first)}</p></div>
      <div class="warning"><strong>什么时候看兽医</strong>${esc(s.alert)}</div>
      <div class="about-box"><h2>延伸了解</h2><p>与这个表现相关的保健方向是“${esc(related.title)}”。同一种表现可能有多种原因，不能仅凭表现选产品。</p><a class="btn" href="#/series/${related.id}">了解${esc(related.title)} →</a></div>
      ${sourceLinks(guide.sources)}</div>`;
  }

  function series() {
    return `<div class="wrap section">${sectionHead('宠物中药保健系列', '从养护目的认识五类方向。传统草本思路不等于已证实的犬猫疗效。', '保健方向')}
      <div class="grid cols-3">${W.series.map(seriesCard).join('')}</div>
      <div class="about-box selection-guide"><h2>看产品之前，先核对四件事</h2><ol>${W.selection.map(x => `<li>${esc(x)}</li>`).join('')}</ol><p><a href="#/sources">查看农业农村部文件与完整资料依据 →</a></p></div>
      <div class="lock-note">下列产品示例来自香港品牌公开页面，未验证独立用户反馈、犬猫临床疗效、中国大陆可购性和登记状态。</div></div>`;
  }

  function seriesDetail(id) {
    const s = W.series.find(x => x.id === id);
    if (!s) return notFound();
    const p = s.product;
    const related = W.symptoms.filter(x => x.series === id);
    const guide = W.seriesGuide[id];
    const extra = (W.seriesExtra && W.seriesExtra[id]) || { daily: [], myths: [] };
    return `<div class="wrap section wellness-detail"><a class="doc-back" href="#/series">← 返回保健系列</a>
      <div class="section-label">保健系列</div><h1>${esc(s.title)}</h1><p class="section-desc">${esc(s.need)}</p>
      <div class="about-box"><h2>先做的日常管理</h2><p>${esc(guide.baseline)}</p><p>${esc(s.intro)}</p>${extra.daily.length ? `<ul>${extra.daily.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}</div>
      <div class="about-box"><h2>传统草本思路</h2><p>${esc(s.herb)}</p>${extra.myths.length ? `<div class="myth-box"><strong>常见误区</strong><ul>${extra.myths.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</div>
      <div class="about-box"><h2>相关观察线索</h2>${related.map(x => `<p><a class="more" href="#/symptoms/${x.id}">${esc(x.title)} →</a></p>`).join('')}</div>
      <div class="about-box product-reference"><h2>产品参考：${esc(p.name)}</h2>
        <dl><dt>适用场景</dt><dd>${esc(p.scene)}</dd><dt>对应表现</dt><dd>${esc(p.sign)}</dd><dt>主要成分 / 方向</dt><dd>${esc(p.ingredients)}</dd></dl>
        <p class="product-caveat">以上信息取自品牌公开页面，未经独立核实，不涉及疗效判断，也不是购买推荐。已有疾病、正在用药或处于幼龄、妊娠、哺乳期的犬猫，先让执业兽医核对再用。</p>
        <a class="more" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">查看品牌原始页面 ↗</a></div>
      <div class="about-box"><h2>带去问兽医</h2><p>${esc(guide.question)}</p></div>
      ${sourceLinks([...guide.sources, 'moa-label', 'petzup'])}</div>`;
  }

  function sources() {
    return `<div class="wrap section">${sectionHead('资料依据与核查方法', '每条资料标明来源类型。法规与指南说明原则；品牌页面仅说明产品自述，不能代替犬猫疗效证据。', '核查')}
      <div class="about-box selection-guide"><h2>给养宠人的产品核对清单</h2><ol>${W.selection.map(x => `<li>${esc(x)}</li>`).join('')}</ol></div>
      <div class="grid cols-2">${W.sources.map(s => mediaCard({ href: s.url, external: true, glyph: '据', eyebrow: s.kind, title: s.title, desc: s.note, more: '查看原始资料 ↗' })).join('')}</div>
      <div class="lock-note">资料核对日期：${esc(W.reviewed)}。网站未对产品进行临床试验，也未验证其好评、注册状态或当地可购性；如来源更新，以原始页面为准。</div></div>`;
  }

  function articleCard(a) {
    return mediaCard({ href: '#/theory/' + encodeURIComponent(a.id), icon: 'flower-2', eyebrow: '辨证食养', title: a.title, desc: a.excerpt, more: '阅读全文 →' });
  }
  function recipeCard(r) {
    const actions = `<div class="card-actions"><a class="more" href="#/recipes/${encodeURIComponent(r.id)}">在线阅读 →</a>${r.download ? `<a class="more" href="${esc(r.download)}" download>下载 Markdown ↓</a>` : ''}</div>`;
    return mediaCard({ glyph: esc(r.species), eyebrow: `${r.age} · ${r.breed}`, title: r.title, desc: r.excerpt, extra: actions });
  }

  function theory() {
    return `<div class="wrap section">
      ${sectionHead('辨证食养', '中兽医的整体观与辨证论治，回答「同一份配方，为什么适合它而不适合它」。', '理论')}
      <div class="grid cols-2">${D.articles.map(a => articleCard(a)).join('')}</div>
      <div class="lock-note">以上导论为知识梳理，不构成诊断、处方或营养处方。具体个体的体质判断与食养方案，请咨询执业中兽医。</div>
    </div>`;
  }

  function recipes() {
    const breeds = [...new Set(D.recipes.map(r => r.breed))];
    return `<div class="wrap section">
      ${sectionHead('最新食谱 · 17 份 Word 转 Markdown', '直接来自「中药食养/食谱」目录当前版 Word 文件。按物种、年龄段与品种筛选，点击在线阅读或下载 Markdown。', '食谱')}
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
    const groups = [...new Set(D.nutrition.map(n => n.group || '食材营养'))];
    const body = groups.map(g => {
      const list = D.nutrition.filter(n => (n.group || '食材营养') === g);
      return `<div class="nut-group"><h3 class="nut-group-title">${esc(g)} <span>${list.length}</span></h3>
        <div class="grid cols-3">${list.map(n => mediaCard({ href: '#/nutrition/' + encodeURIComponent(n.id), glyph: '营', eyebrow: g, title: n.title, desc: n.excerpt, more: '查看数据 →' })).join('')}</div></div>`;
    }).join('');
    return `<div class="wrap section">
      ${sectionHead('食材营养成分', '每 100 g 可食部、生鲜状态为主。按类别查阅单个食材，替换食材前先在这里核对数据。', '营养')}
      ${body}
      <div class="lock-note">数据出自《中国食物成分表（第 6 版）》等来源，明确声明不得用于商业目的。不同来源数值不可混用；做配方时以同一来源的同一条目为准。</div>
    </div>`;
  }

  function library(group) {
    const groups = [...new Set(D.books.map(b => b.group))];
    const list = group ? D.books.filter(b => b.group === group) : D.books;
    return `<div class="wrap section">
      ${sectionHead('典籍与参考书库', '药膳典籍与宠物生理病理教材目录。原书为扫描件， OCR 文本可能存在识别误差，请以原始资料为准。', '典籍')}
      <div class="filters" style="gap:8px">
        <a class="btn sm ${group ? 'ghost' : ''}" href="#/library">全部</a>
        ${groups.map(g => `<a class="btn sm ${group === g ? '' : 'ghost'}" href="#/library/${encodeURIComponent(g)}">${esc(g)}</a>`).join('')}
      </div>
      <div class="grid cols-3">${list.map(bookCard).join('')}</div>
      <div class="lock-note">本站仅登记典籍目录与元数据，未嵌入 OCR 全文。需要查阅原始资料时，请回到「中药食养」目录下对应书籍库。</div>
    </div>`;
  }
  function bookCard(b) {
    const meta = `<div class="book-meta">${esc(b.category)} ｜ 整理文本约 ${b.sizeKB} KB</div>`;
    return mediaCard({ glyph: '典', eyebrow: b.group, title: b.title, desc: b.desc || '', extra: meta });
  }

  function guides() {
    const items = [
      { href: '#/guides/urgent', icon: 'stethoscope', eyebrow: '就医指引', title: '什么时候必须就医', desc: '列出需要立即就医的红旗信号，以及可以短期在家观察的情况。' },
      { href: '#/guides/season', icon: 'calendar-days', eyebrow: '四季养护', title: '四季养护要点', desc: '春夏秋冬，犬猫在驱虫、饮水与保暖上的重点。' },
      { href: '#/guides/faq', icon: 'circle-help', eyebrow: '常见问题', title: '养宠人常见问题', desc: '软便、草本安全、处方粮、换粮等常见疑问。' },
      { href: '#/guides/glossary', icon: 'book-open', eyebrow: '术语表', title: '中兽医与营养术语', desc: '辨证、四气五味、AAFCO、RER 等名词解释。' }
    ];
    return `<div class="wrap section">${sectionHead('养护指南', '把观察、就医与日常养护放在一起，按需要查阅。', '指南')}
      <div class="grid cols-2">${items.map(mediaCard).join('')}</div></div>`;
  }

  function guideUrgent() {
    return `<div class="wrap section">${sectionHead('就医指引', '分清「立即就医」「可短期观察」与「记录要点」，避免延误。', '指南')}
      <div class="warning"><strong>出现以下情况，立即联系急诊兽医</strong><ul class="flag-list">${W.redFlags.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="about-box"><h2>可以先在家短期观察的情况</h2><p>精神食欲正常、无脱水、无持续加重时，可先记录 24–48 小时：</p><ul>${W.observeFirst.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
      <div class="about-box"><h2>就医前准备好这些</h2><ul>
        <li>开始时间、频率与变化过程；</li>
        <li>近期换粮、零食、误食与用药；</li>
        <li>体重、饮水量与排便记录，可附照片或视频；</li>
        <li>既往病史、疫苗与驱虫记录。</li></ul></div>
      <div class="lock-note">本页只帮助判断就医时机，不替代兽医诊断。<a href="#/sources">查看资料依据 →</a></div></div>`;
  }

  function guideSeason() {
    return `<div class="wrap section">${sectionHead('四季养护', '随季节调整驱虫、饮水、保暖与运动，是日常养护的基础。', '指南')}
      <div class="grid cols-2">${W.seasons.map(s => `<article class="card"><div class="card-top"><span class="card-glyph">${esc(s.name)}</span><span class="card-eyebrow">${esc(s.name)}季</span></div><div class="card-body"><h3>${esc(s.name)}季要点</h3><p><strong>犬：</strong>${esc(s.dog)}</p><p><strong>猫：</strong>${esc(s.cat)}</p><div class="card-note">${esc(s.tip)}</div></div></article>`).join('')}</div>
      <div class="lock-note">季节建议为一般性提示，具体按所在地区气候与兽医建议调整。</div></div>`;
  }

  function guideFaq() {
    return `<div class="wrap section">${sectionHead('养宠人常见问题', '关于软便、草本安全、处方粮与换粮的高频疑问。', '指南')}
      <div class="faq-list">${W.faqs.map((f, i) => `<details class="faq-item"><summary><span class="faq-no">Q${i + 1}</span>${esc(f.q)}</summary><div class="faq-a">${esc(f.a)}</div></details>`).join('')}</div>
      <div class="lock-note">回答为通用科普，不构成诊疗建议；个体情况请咨询执业兽医。</div></div>`;
  }

  function guideGlossary() {
    return `<div class="wrap section">${sectionHead('中兽医与营养术语', '读懂站内出现的专业名词。', '指南')}
      <dl class="glossary">${W.glossary.map(g => `<div class="gloss-item"><dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd></div>`).join('')}</dl></div>`;
  }

  function about() {
    return `<div class="wrap section">
      ${sectionHead('关于本站', '格物草本网以“中药 × 宠物保健”为主线，帮助犬猫主人记录表现、理解方向、核对产品。', '关于')}
      <div class="about-grid">
        <div class="about-box">
          <h3>站点定位</h3>
          <p>从日常表现进入五大保健系列；专业食谱、营养和典籍资料供进一步学习：</p>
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
      case 'symptoms': html = parts[1] ? symptomDetail(parts[1]) : symptoms(); key = 'symptoms'; break;
      case 'series': html = parts[1] ? seriesDetail(parts[1]) : series(); key = 'series'; break;
      case 'guides':
        if (!parts[1]) html = guides();
        else if (parts[1] === 'urgent') html = guideUrgent();
        else if (parts[1] === 'season') html = guideSeason();
        else if (parts[1] === 'faq') html = guideFaq();
        else if (parts[1] === 'glossary') html = guideGlossary();
        else html = notFound();
        key = 'guides'; break;
      case 'sources': html = sources(); key = 'sources'; break;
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
    const nm = document.getElementById('navMore');
    if (nm) { nm.classList.remove('open'); nm.classList.toggle('active', !!nm.querySelector('.nav-dropdown a.active')); }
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
  W.symptoms.forEach(s => index.push({ kind: '亚健康自查', title: s.title, text: s.observe + s.alert, href: '#/symptoms/' + s.id }));
  W.series.forEach(s => index.push({ kind: '保健系列', title: s.title, text: s.need + s.intro + s.herb + s.product.name + s.product.ingredients, href: '#/series/' + s.id }));
  (W.extraSignals || []).forEach(s => index.push({ kind: '观察信号', title: s.title, text: s.tag + s.observe + s.alert, href: '#/symptoms' }));
  (W.faqs || []).forEach(f => index.push({ kind: '常见问题', title: f.q, text: f.a, href: '#/guides/faq' }));
  (W.glossary || []).forEach(g => index.push({ kind: '术语', title: g.term, text: g.def, href: '#/guides/glossary' }));
  (W.seasons || []).forEach(s => index.push({ kind: '四季养护', title: s.name + '季养护', text: s.dog + s.cat + s.tip, href: '#/guides/season' }));
  (W.redFlags || []).forEach(x => index.push({ kind: '就医指引', title: '红旗信号', text: x, href: '#/guides/urgent' }));
  W.sources.forEach(s => index.push({ kind: '资料依据', title: s.title, text: s.kind + s.note, href: '#/sources' }));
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
  const navMore = document.getElementById('navMore');
  const navMoreBtn = document.getElementById('navMoreBtn');
  if (navMore && navMoreBtn) {
    navMoreBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = navMore.classList.toggle('open');
      navMoreBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!navMore.contains(e.target)) { navMore.classList.remove('open'); navMoreBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  window.addEventListener('hashchange', route);
  route();
})();
