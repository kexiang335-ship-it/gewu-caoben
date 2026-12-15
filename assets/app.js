/* 格物草本网 · 前端逻辑（无依赖静态站点） */
(function () {
  'use strict';
  const D = window.SITE_DATA;
  const W = window.WELLNESS_DATA;
  const app = document.getElementById('app');
  if (!D || !W) { app.innerHTML = '<div class="wrap section"><p>数据未加载。</p></div>'; return; }

  /* ---------- 工具 ---------- */
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function inline(s) {
    let t = esc(s);
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
    t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    t = t.replace(/href="([^"]+)\.md" target="_blank"/g, (all, file) => {
      const n = tables.find(t => t.id === 'nut-' + file);
      return n ? 'href="' + foodLink(n) + '"' : all;
    });
    t = t.replace(/(^|[\s：])((?:https?:\/\/)[^\s<>，。；）]+)/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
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

  const art = name => `<span class="spot spot-${name}" aria-hidden="true"></span>`;
  const covers = {观察:'dog', 保健方向:'run', 理论:'books', 食谱:'bowl', 营养:'scale', 指南:'cat', 典籍:'books', 核查:'scale', 关于:'dog'};
  const topics = {energy:'dog', immunity:'dog', digestion:'bowl', liver:'scale', joints:'run', skin:'cat'};
  function sectionHead(title, kind) {
    return kind === '留意' ? `<h2 class="section-title">${esc(title)}</h2>`
      : `<div class="mast"><h1>${esc(title)}</h1>${art(covers[kind])}</div>`;
  }

  function sourceLinks(ids) {
    return `<div class="source-links"><strong>参考资料</strong>${ids.map(id => W.sources.find(x => x.id === id)).filter(Boolean).map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a>`).join('')}</div>`;
  }

  /* ---------- 页面 ---------- */
  const F=window.FIELD_NOTES;
  W.sources.push(...F.references);
  const photo=(name,alt)=>`<img class="scene" loading="lazy" src="assets/art/${name}.jpg" alt="${esc(alt)}">`;
  const storyLink=i=>'#/theory/'+encodeURIComponent(D.articles[i].id);
  const sections=[['一','亚健康自查','symptoms'],['二','保健系列','series'],['三','食养与养宠','learn']];
  const directions={immunity:'强化免疫',digestion:'肠胃调理',liver:'保肝护肝',joints:'健骨补钙',skin:'护肤美发'};
  const scenes={energy:['run','草地上奔跑的犬'],water:['water','猫从碗里喝水'],behavior:['coat','猫在舔爪'],joints:['walk','草地上的金毛犬']};
  const shortcuts = [
    ['journal','饮食记录','M5 3h14v18H5z M9 3v18 M12 8h4 M12 12h4'],
    ['calculator','食材计算器','M5 2.5h14v19H5z M8.5 6h7v3h-7z M9 13h.5m5 0h.5 M9 17h.5m5 0h.5'],
    ['nutrition','食材成分对照','M3 20h18 M6 16v-6 M12 16V4 M18 16V8'],
    ['recipes','鲜食食谱','M2 11h20a10 10 0 0 1-20 0Z M8 21h8 M6 8c1-3 3-4 6-3 2-1 5-1 6 3 M12 5q1-3 4-3']
  ];
  const articleTitles=['从一次散步读懂“治未病”','四气五味与犬猫体质','书里的脏腑和化验单上的器官','药食同源的材料，犬猫也能吃吗？','看懂一张食物成分表'];
  function home(){
    const signalStory = id => [scenes[id][0], allSignals.find(s=>s.id===id).title, 'symptoms/'+id, scenes[id][1]];
    const stories = [
      ['meal','犬的一日饮食','meals','狗和一碗主粮'],
      signalStory('water'), signalStory('energy')
    ];
    return `<section class="front pet-front"><div class="wrap front-inner">
      <div class="pet-intro"><div class="pet-heading"><h1>宠物助手</h1><span>本地规则版</span></div>
        <div id="homeAssistant" class="my-page"><p role="status">正在读取本机档案…</p></div>
      </div>
      <div class="pet-art">
        <img src="assets/art/cover.webp" width="1536" height="1024" fetchpriority="high" alt="草木间的柴犬与狸花猫">
        <div class="actions"><a class="quiet-link" href="#/meals">宠物食养 →</a>
          <a class="quiet-link" href="#/symptoms">查症状 →</a></div>
      </div>
    </div></section>
    <nav class="wrap quick" aria-label="常用工具">${shortcuts.map(([route,title,path])=>
      `<a href="#/${route}"><svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>${title}</a>`).join('')}</nav>
    <section class="wrap features" aria-label="日常观察与饮食">
      ${stories.map(([img,title,route,alt])=>`<a href="#/${route}">${photo(img,alt)}<h2>${esc(title)}</h2></a>`).join('')}
    </section>
    <section class="wash"><div class="wrap">
      <h2><a href="#/series">保健系列 <span aria-hidden="true">→</span></a></h2>
      <nav class="series-strip" aria-label="五个保健方向">
        ${W.series.map(({id})=>`<a href="#/series/${id}">${art(topics[id])}${directions[id]}</a>`).join('')}
      </nav>
    </div></section>
    <section class="wrap bookend">
      <div><h2><a href="#/theory">食养导读 <span aria-hidden="true">→</span></a></h2>
        <nav class="line-list" aria-label="食养导读">${[0,1,3].map(i=>`<a href="${storyLink(i)}">${esc(articleTitles[i])}</a>`).join('')}</nav>
      </div>
      <div><h2>养宠专栏</h2><nav class="line-list" aria-label="养宠专栏">
        ${shelves[0][2].map(([title,route])=>`<a href="#/${route}">${title}</a>`).join('')}
      </nav></div>
      <a class="class-link" href="course.html">${art('books')}<h2>中兽医学课堂 <span aria-hidden="true">→</span></h2></a>
    </section>`;
  }
  const shelves=[
    ['养宠专栏','puppy',[['第一次养宠','first'],['犬猫生产与产后','birth'],['日常护理与视频','guides']]],
    ['饮食工具','meal',[['一日饮食','meals'],['饮食记录','journal'],['鲜食食谱','recipes'],['食材成分对照','nutrition'],['食材计算器','calculator']]],
    ['中药食养','water',[['食养导读','theory'],['中兽医学课堂','course.html'],['典籍库','library'],['术语表','guides/glossary'],['资料来源','sources']]]
  ];
  function learn(){
    return `<div class="wrap section">${sectionHead('食养与养宠','食谱')}
      <div class="shelves">${shelves.map(([title,img,list])=>`<section>${photo(img,'')}<h2>${title}</h2>
        <nav class="line-list" aria-label="${title}">${list.map(([t,r])=>`<a href="${r==='course.html'?r:'#/'+r}">${t}</a>`).join('')}</nav>
      </section>`).join('')}</div></div>`;
  }
  function meals(){
    return `<article class="wrap section sheet feature-page"><h1>犬的一日饮食</h1>
      ${photo('meal','狗和一碗主粮')}
      <p class="opening">早上拌了半勺肉，训练时奖励了几块，晚饭后家里人又分了一口。要说清它一天吃了什么，只看饭碗就漏了两顿加餐。</p>
      <h2>一日饮食记录</h2>
      <table class="meal-table"><thead><tr><th>吃了什么</th><th>怎么记</th></tr></thead><tbody>
        <tr><th>主粮</th><td>称出盛进碗里的量，再减去剩下的量。</td></tr>
        <tr><th>鲜食</th><td>写明生重或熟重、去骨与否，别把一锅当一餐。</td></tr>
        <tr><th>零食</th><td>把训练奖励和家人给的小食也算上。</td></tr>
        <tr><th>补充品</th><td>拍下完整标签，记下实际用了多少。</td></tr>
      </tbody></table>
      <a class="btn" href="#/journal">填写记录 →</a>
      <h2>自制食谱的营养缺口</h2>
      <figure class="survey"><strong>95%</strong><figcaption>研究中的 200 份成犬维持期食谱里，约 95% 至少有一种必需营养素不足。</figcaption>
        <div aria-hidden="true"></div>
        <small><a href="https://pubmed.ncbi.nlm.nih.gov/23683013/" target="_blank" rel="noopener">Stockman 等 · JAVMA 2013 ↗</a>　<a target="_blank" rel="noopener" href="https://ccah.vetmed.ucdavis.edu/sites/g/files/dgvnsk4586/files/local_resources/pdfs/Homemade_dog_food_recipes_July-15-2013_UCD-News.pdf">加州大学戴维斯分校原文 ↗</a></small>
      </figure>
      <p>研究人员分析的是书本和网站收集的食谱。这一比例不能用来预测某只狗患病的概率，也不适用于猫。</p>
      <h2>待办清单</h2>
      <ul class="routine"><li>固定用同一台秤记录体重，结合<a class="quiet-link" href="#/symptoms/weight">体况评分图</a>看腰线和肋骨。</li>
        <li>把家人一天给的零食集中记在一处，复诊时带上主粮包装。</li>
        <li>接触宠物食品前后洗手。用过的食盆和量勺及时清洗，剩下的湿粮及时冷藏或丢弃。</li></ul>
      <h2>草本配料</h2><p>同样写着“山药”，鲜山药、干片和混有其他材料的粉末，称出来的十克并不相同。读本草可以了解“健脾”一词的来历。要判断手里的产品能不能加入日粮，还得看完整配料和现用药物。</p>
      <p>打算长期自制，或给正在吃处方粮的犬猫加餐，请先让兽医营养专业人员核算整份配方。</p>
      <nav class="line-list"><a href="${storyLink(3)}">药食同源的材料，犬猫也能吃吗？</a><a href="#/recipes">查阅食谱原稿</a></nav>
      <details class="references"><summary>犬的淀粉消化研究</summary>${research('safety')}</details>
      ${sourceLinks(['foodplan','home-diet','wsava','weight-cn','vca-herb','foodsafe'])}</article>`;
  }
  const mealsFields=['日期、犬猫名与体重','主粮与实际吃下的量','鲜食、生熟状态与重量','零食、训练奖励和家人加餐','补充剂、草本产品与用药','食欲、排便和活动变化'];
  const fields=(items,id)=>items.map((q,i)=>`<label>${esc(q)}<textarea rows="2" data-note="${id+i}" maxlength="1200">${esc(noteDrafts.get(id+i)||'')}</textarea><span class="print-note">${esc(noteDrafts.get(id+i)||'未记录')}</span></label>`).join('');
  function journal(){
    exportText=()=>['犬猫饮食记录',...mealsFields.map((x,i)=>x+'　'+(noteDrafts.get('meal'+i)||'未记录'))].join('\n');
    return `<div class="wrap section sheet"><a class="doc-back" href="#/meals">← 一日饮食</a>${sectionHead('饮食记录','食谱')}
    <section class="notes journal">${fields(mealsFields,'meal')}${tools('复制记录')}<p class="fine">记录仅留在本页，刷新前请复制或打印。</p></section>
    <nav class="line-list"><a href="#/calculator">按克核对食材</a><a href="#/symptoms">记录身体变化</a></nav>${sourceLinks(['wsava','foodplan'])}</div>`;
  }

  const noteDrafts = new Map();
  const allSignals = F.signals;
  const {er,table,aliases,groups:signalGroups,urgent}=F.clinical;
  const signalState={selected:'全部',species:'全部',query:'',group:''};
  const signalById=new Map(allSignals.map(s=>[s.id,s]));
  const normalizeQuery=q=>q.toLowerCase().replace(/[\s，。？！、,.!?]/g,'').replace(/^(我家|我的|家里|小狗狗|小猫咪|狗狗|猫猫|猫咪|小猫|小狗|犬|狗|猫)+/,'').replace(/(怎么办|怎么回事|什么情况|怎么了|了呀|了)$/,'').replace(/一直|突然|老是|总是|经常|反复|频繁/g,'');
  function matches(s,query){
    const compact=query.replace(/\s/g,'');
    if(!compact)return true;
    if(/^(犬|狗|猫|狗狗|猫咪|猫猫)$/.test(compact))return true;
    const key=normalizeQuery(query)||compact;
    if(aliases[s.id].split(' ').includes(compact))return true;
    const terms=(s.title+' '+aliases[s.id]).split(/[ 、]+/);
    if(terms.some(t=>t.includes(key)||key.length>1&&t.length>=2&&key.includes(t)))return true;
    return key.length>=2&&(s.title.includes(key)||s.observe.includes(key));
  }
  const pickSpecies=q=>/犬|狗/.test(q)&&!q.includes('猫')?'犬':q.includes('猫')&&!/犬|狗/.test(q)?'猫':'全部';
  const cite=ref=>`<a class="ref-link" target="_blank" rel="noopener noreferrer" href="${esc(ref.url)}">${esc(ref.org+' · '+ref.topic)} ↗</a>`;
  function visitPath(s,pet){
    const suffix=s.species==='犬猫'?({'犬':'/dog','猫':'/cat'}[pet]||''):'';
    return '#/symptoms/'+s.id+suffix;
  }
  const safetyStrip=()=>`<a class="rush" href="#/guides/urgent"><strong>立即急诊 <span>→</span></strong><span>呼吸困难、昏倒、抽搐、尿不出、反复干呕吐不出或疑似中毒</span></a>`;
  function tools(label) {
    return `<div class="tools"><button class="btn sm" type="button" data-copy>${label}</button>
      <button class="btn sm ghost" type="button" data-print>打印</button><output role="status"></output></div>`;
  }
  let exportText;
  app.addEventListener('input',e => {
    const field = e.target.dataset.note;
    if (field) {
      noteDrafts.set(field,e.target.value);
      e.target.nextElementSibling.textContent = e.target.value || '未记录';
    }
  });
  app.addEventListener('click',async e => {
    if (e.target.closest('[data-print]')) window.print();
    const button = e.target.closest('[data-copy]');
    if (!button || !exportText) return;
    const out = button.parentElement.querySelector('output');
    const text = exportText();
    out.replaceChildren();
    try {
      await navigator.clipboard.writeText(text);
      out.textContent = '已复制';
    } catch {
      const area = document.createElement('textarea');
      area.readOnly = true;
      area.value = text;
      area.setAttribute('aria-label','选中后复制');
      out.append('请手动复制',area);
      area.select();
    }
  });
  function symptoms(){
    return `<section class="wrap section finder">
      ${sectionHead('亚健康自查','观察')}${safetyStrip()}
      <div class="find-tools">
        <div class="species-choice" role="group" aria-label="物种">${['全部','犬','猫'].map(x=>`<button data-pet="${x}" aria-pressed="${x===signalState.species}">${x}</button>`).join('')}</div>
        <input id="lookup" type="search" autocomplete="off" value="${esc(signalState.query)}" placeholder="拉稀、尿不出、没精神…" aria-label="查找表现">
        <select id="signalGroup" aria-label="按表现筛选"><option value="">全部表现</option>${Object.keys(signalGroups).map(g=>`<option ${g===signalState.group?'selected':''}>${g}</option>`).join('')}<option ${signalState.group==='立即急诊'?'selected':''}>立即急诊</option></select>
      </div>
      <div id="signalList"></div>
      <p id="no-signal" hidden>未查到匹配项，无法排除风险。请联系兽医。</p>
      <button class="reset-find" hidden>清除筛选</button>
      <div class="clinic-refs">${cite(er)}${cite(table)}</div>
    </section>`;
  }
  function filterSignals(move=false){
    const {species,query,group}=signalState;
    const q=query.trim();
    const box=app.querySelector('#signalList');
    const focused=q||group;
    const sets=[['立即急诊',Array.from(urgent)],...Object.entries(signalGroups).map(([name,ids])=>[name,ids.split(' ')])];
    if(!focused)sets.push(sets.shift());
    const rows=sets.map(([name,ids])=>{
      const emergency=name==='立即急诊';
      if(group&&group!==name)return '';
      const hits=ids.map(id=>signalById.get(id)).filter(s=>(group||urgent.has(s.id)===emergency)&&(species==='全部'||s.species.includes(species))&&matches(s,q));
      if(!hits.length)return '';
      return `<section class="signal-set ${emergency?'is-rush':''}">${group?'':`<h2>${name}</h2>`}<div>${hits.map(s=>{
        const sos=urgent.has(s.id);
        const showPet=species==='全部'&&s.species!=='犬猫'&&!s.title.startsWith(s.species);
        return `<a data-signal="${s.id}" class="${sos?'urgent-case':''}" href="${visitPath(s,species)}"><span>${showPet?s.species+' · ':''}${esc(species==='犬'&&s.id==='resp'?'呼吸费力':s.title)}</span>${sos&&!emergency?'<b>立即急诊</b>':''}<i aria-hidden="true">→</i></a>`;
      }).join('')}</div></section>`;
    }).join('');
    box.innerHTML=rows;
    app.querySelector('#no-signal').hidden=!!rows;
    app.querySelector('.reset-find').hidden=!focused&&species==='全部';
    app.querySelectorAll('[data-pet]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pet===species));
    app.querySelector('#signalGroup').value=group;
    if(move){
      const top=app.querySelector('.rush').getBoundingClientRect().top-document.getElementById('siteHeader').getBoundingClientRect().bottom-10;
      if(top<0)window.scrollBy({top,behavior:'instant'});
    }
  }
  app.addEventListener('input',e=>{
    if(e.target.id!=='lookup')return;
    signalState.query=e.target.value;
    const pet=pickSpecies(signalState.query);
    signalState.species=pet==='全部'?signalState.selected:pet;
    signalState.group='';filterSignals(true);
  });
  app.addEventListener('change',e=>{
    if(e.target.id!=='signalGroup')return;
    signalState.group=e.target.value;signalState.selected=signalState.species;
    signalState.query=app.querySelector('#lookup').value='';
    filterSignals(true);
  });
  app.addEventListener('click',e=>{
    const b=e.target.closest('[data-pet],.reset-find');
    if(!b)return;
    signalState.selected=signalState.species=b.dataset.pet||'全部';
    if(!b.dataset.pet){signalState.group='';signalState.query=app.querySelector('#lookup').value='';}
    else if(pickSpecies(signalState.query)!=='全部')signalState.query=app.querySelector('#lookup').value=normalizeQuery(signalState.query);
    filterSignals(true);
  });
  function symptomDetail(id,kind) {
    const s=signalById.get(id);
    if(!s)return notFound();
    const sos=urgent.has(id);
    const refs=[s.source,s.extra,er,table].filter((r,i,a)=>r&&a.findIndex(x=>x?.url===r.url)===i);
    const prompts=s.log.some(x=>/时间|何时|从哪天/.test(x))?s.log:['何时开始',...s.log];
    const pet=s.species==='犬猫'?(kind==='dog'?'犬':kind==='cat'?'猫':s.species):s.species;
    const title=pet==='犬'&&id==='resp'?'呼吸费力':s.title;
    const heading=pet!=='犬猫'&&!title.startsWith(pet)?pet+' · '+title:title;
    const base=id+'-visit-'+pet+'-';
    const notes=()=>prompts.map((q,i)=>q+'　'+(noteDrafts.get(base+i)||'未记录'));
    exportText=()=>[heading,...notes(),s.alert,...refs.map(r=>r.url)].join('\n');
    const form=`${fields(prompts,base)}${tools('复制记录')}<p class="fine">刷新后清空</p>`;
    return `<div class="wrap section wellness-detail visit">
     <a class="doc-back" href="#/symptoms">← 亚健康自查</a>
     <div class="mast"><h1>${esc(heading)}</h1></div>
     <div class="visit-action ${sos?'critical':''}">${esc(s.alert)} <a href="${aidPath(aidForSignal.get(id))}">现场急救 →</a></div>
     <p class="opening">${esc(s.observe)}</p>
     ${id==='toxin'?'<a class="ref-link" href="#/symptoms/lily">猫接触百合、花粉或花瓶水 →</a>':''}
     ${id==='vomit'?'<nav class="visit-related"><a href="#/symptoms/bloat">犬干呕、腹胀 →</a><a href="#/symptoms/retch">猫干呕、腹胀 →</a></nav>':''}
     ${id==='water'?'<a class="ref-link" href="#/symptoms/urine">排尿困难或血尿 →</a>':''}
     <div class="clinic-refs">${refs.filter(r=>r===s.source||r===s.extra).map(cite).join('')}</div>
     ${sos?`<details class="notes emergency-notes"><summary>就诊记录</summary>${form}</details>`:`<section class="notes"><h2>就诊记录</h2>${form}</section>`}
     ${id==='dental'?videos(2):''}
     ${id==='weight'||id==='senior'?`<details class="references"><summary>研究文献</summary>${research(id==='weight'?'intro':'sizhen')}</details>`:''}
     ${refs.some(r=>r!==s.source&&r!==s.extra)?`<details class="references"><summary>就医依据</summary><div class="clinic-refs">${refs.filter(r=>r!==s.source&&r!==s.extra).map(cite).join('')}</div></details>`:''}
     ${!sos&&s.series?`<nav class="line-list"><a href="#/series/${s.series}">${directions[s.series]} →</a></nav>`:''}
     </div>`;
  }
  const labelChecks = [
    '产品类别与适用物种','生命阶段、禁忌和使用限制','配料与现用药物、补充剂的重复及相互作用','生产商、批次和保质期','功效声称与犬猫研究依据'
  ];
  function series() {
    return `<div class="wrap section">${sectionHead('保健系列', '保健方向')}
      <div class="editorial-split"><div>${photo('walk','草地上的金毛犬')}</div>
      <nav class="line-list directions">${W.series.map(x=>`<a href="#/series/${x.id}"><strong>${directions[x.id]}</strong><small>${esc(x.title)}</small></a>`).join('')}</nav></div>
      <p class="fine">系列名沿用保健主题分类，不代表产品功效。</p>
      <section class="about-box selection-guide"><h2>标签核对清单</h2>
        ${labelChecks.map((q,i)=>`<label class="tick"><input type="checkbox" data-check="${i}" ${noteDrafts.has('label'+i)?'checked':''}>${q}</label>`).join('')}
        ${sourceLinks(['moa-label','vca-supplement'])}</section></div>`;
  }
  app.addEventListener('change',e => {
    if (e.target.matches('[data-check]')) {
      const key='label'+e.target.dataset.check;
      if (e.target.checked) noteDrafts.set(key,true); else noteDrafts.delete(key);
    }
  });
  function seriesDetail(id) {
    const item = W.series.find(x=>x.id===id);
    if (!item) return notFound();
    const guide = W.seriesGuide[id], p = item.product;
    const related = allSignals.find(s=>s.series===id);
    const list = W.seriesExtra[id].daily;
    return `<div class="wrap section wellness-detail">
      <a class="doc-back" href="#/series">← 保健系列</a>
      <div class="mast"><h1>${directions[id]}</h1>${art(topics[id])}</div>
      <nav class="switcher" aria-label="其他保健主题">${W.series.map(x=>`<a href="#/series/${x.id}" ${x===item?'aria-current="page"':''}>${directions[x.id]}</a>`).join('')}</nav>
      <p class="opening">${esc(item.intro)}</p>
      <ul class="routine">${list.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      <div class="callout"><h2>问诊要点</h2><p>${esc(guide.question)}</p>
      <a class="quiet-link" href="#/symptoms/${related.id}">记录「${esc(related.title)}」 →</a></div>
      <h2>草本配料</h2><p>${esc(item.herb)}</p><a class="quiet-link" href="${storyLink(3)}">草本材料与风险 →</a>
      <details class="faq-item"><summary>产品参考 · ${esc(p.name)}</summary>
        <div class="faq-a"><p>${esc(p.ingredients)}</p><p>以上为品牌自述，未独立验证疗效。添加前请让兽医核对成分与现用药物。</p>
        <a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="quiet-link">品牌原页 ↗</a></div></details>
      ${sourceLinks([...new Set([...guide.sources,'moa-label','vca-supplement'])])}</div>`;
  }

  function research(lesson){
    return window.STUDIES.filter(x=>!lesson||x.lesson===lesson).map(p=>`<article class="citation"><a class="ref-link" href="https://www.nature.com/articles/${p.id}" target="_blank" rel="noopener">${p.topic} · ${p.author}，${p.journal}，${p.year} ↗</a><p>${p.text}</p></article>`).join('');
  }
  function sources() {
    const groups = [
      ['食品成分与监管',['cdc','moa-label','moa-herb','flavours']],['营养标准与配方参照',['fediaf','aafco','moss','judy','balance']],
      ['日常照护与急诊',['bones','season-cat','season-dog','triage','allium','avma-firstaid','avma-itch']],
      ['营养与用药',['wsava','home-diet','senior-care','vca-herb','vca-supplement']],
      ['饮食与护理',F.references.filter(x=>x.kind!=='专栏资料').map(x=>x.id)],['养宠专栏',F.references.filter(x=>x.kind==='专栏资料').map(x=>x.id)],['品牌自述',['petzup']]
    ];
    return `<div class="wrap section">${sectionHead('资料来源','核查')}
      <div class="sources-grid">${groups.map(([name,ids])=>`<section><h2>${name}</h2>
        ${ids.map(id=>W.sources.find(s=>s.id===id)).map(s=>`<a class="source-row" data-source="${s.id}" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">
          <strong>${esc(s.title)} ↗</strong><span>${esc(s.kind)} · ${esc(s.note)}</span></a>`).join('')}</section>`).join('')}
        <section><h2>原始资料</h2><nav class="line-list"><a href="#/nutrition">食材成分与逐项出处</a><a href="#/recipes">犬猫食谱原文</a><a href="#/library">教材与典籍</a></nav></section></div>
        <details class="references"><summary>中国疾控 · ${verified.length} 种食材原页</summary>
          <nav class="food-sources">${verified.map(origin).join('')}</nav></details>
        <details class="references"><summary>症状与专业原文 · ${F.clinical.checked}</summary>
          <nav class="food-sources">${Array.from(new Map(allSignals.flatMap(s=>[s.source,s.extra]).filter(Boolean).map(r=>[r.url,r])).values()).map(cite).join('')}</nav></details>
        <details class="references"><summary>研究文献</summary>${research()}</details>
        <details class="references"><summary>哔哩哔哩 · 创作者视频</summary><nav class="line-list">${videos(0,1,2,3,4,5)}</nav></details>
        <details class="references"><summary>摄影与授权</summary>
          <nav class="food-sources">${F.photos.map(x=>`<a class="ref-link" href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.caption+' · '+x.author)} ↗</a>`).join('')}<a href="https://unsplash.com/license" rel="noopener" target="_blank">Unsplash 许可 ↗</a></nav></details>
        <p class="fine">资料整理于 ${esc(W.reviewed)}，食物成分于 2026-12-12 核对。官网更新请以原页为准。</p></div>`;
  }

  function recipeCard(r) {
    return `<a class="recipe-row" href="#/recipes/${encodeURIComponent(r.id)}">${esc(r.breed)} · ${esc(r.age)}<span aria-hidden="true">→</span></a>`;
  }

  function theory() {
    return `<div class="wrap section">
      ${sectionHead('食养导读', '理论')}
      <div class="editorial-split"><div>${photo('water','饮水的猫')}</div>
        <nav class="line-list">${D.articles.map((a,i)=>`<a href="${storyLink(i)}">${esc(articleTitles[i])}</a>`).join('')}</nav>
      </div>

    </div>`;
  }

  function recipes() {
    const breeds = [...new Set(D.recipes.map(r => r.breed))];
    return `<div class="wrap section">
      ${sectionHead('犬猫鲜食食谱', '食谱')}
      <div class="recipe-bar"><strong>换食前，请兽医核对整份配方。</strong><a class="quiet-link" href="#/recipes/guide">读表方法 →</a><a class="quiet-link" href="#/journal">饮食记录 →</a></div>
      <div class="filters">
        <div class="field"><label for="fSpecies">物种</label><select id="fSpecies"><option value="">全部</option><option value="犬">犬</option><option value="猫">猫</option></select></div>
        <div class="field"><label for="fAge">年龄段</label><select id="fAge"><option value="">全部</option><option value="幼">幼年</option><option value="成">成年</option><option value="老年">老年</option></select></div>
        <div class="field"><label for="fBreed">品种</label><select id="fBreed"><option value="">全部</option>${breeds.map(b => `<option value="${esc(b)}">${esc(b)}</option>`).join('')}</select></div>
        <div class="field"><label for="fText">关键词</label><input id="fText" type="search" placeholder="搜索配方内容"></div>
        <div class="result-count" id="fCount" role="status"></div>
      </div>
      <div class="recipe-list" id="recipeGrid"></div>
      <div class="lock-note">原稿来自《互联网狗饭食谱》与《食谱》。部分配料已替换，原方克数不能照搬。</div>
    </div>`;
  }

  function applyRecipeFilters() {
    const grid = document.getElementById('recipeGrid');
    if (!grid) return;
    const sp = document.getElementById('fSpecies').value;
    const breeds = document.getElementById('fBreed');
    for (const o of breeds.options) {
      o.hidden = !!(sp && o.value && !D.recipes.some(r=>r.species===sp && r.breed===o.value));
    }
    if (breeds.selectedOptions[0]?.hidden) breeds.value='';
    const ag = document.getElementById('fAge').value;
    const br = document.getElementById('fBreed').value;
    const tx = document.getElementById('fText').value.trim().toLowerCase();
    const list = D.recipes.filter(r =>
      (!sp || r.species === sp) && (!ag || r.age.includes(ag)) && (!br || r.breed === br) &&
      (!tx || (r.title + r.content).toLowerCase().includes(tx))
    );
    viewState.recipes = [sp,ag,br,document.getElementById('fText').value];
    document.getElementById('fCount').textContent = `共 ${list.length} 份`;
    grid.innerHTML = list.length ? ['犬','猫'].map(sp=>{
      const group=list.filter(x=>x.species===sp);
      return group.length?`<section><h2>${sp}</h2>${group.map(recipeCard).join('')}</section>`:'';
    }).join('') : '<p class="search-empty">没有符合条件的配方，试试放宽筛选。</p>';
  }

  // 数字始终取自现有单品表。保留原始单位、星号、范围和缺失符号。
  const metrics = ['能量 kcal', '蛋白质 g', '脂肪 g', '钙 mg', '磷 mg'];
  const tables = D.nutrition.filter(n => n.id.startsWith('nut-'));
  const foodLink = n => '#/nutrition/' + encodeURIComponent(n.id);
  const foods = D.nutrition.filter(n => n.id.startsWith('food-')).map(n => {
    const fields = Object.fromEntries(n.content.split('\n').filter(row => row.startsWith('|')).map(parseRow));
    const source = tables.find(t => t.content.includes('| ' + n.title + ' |'));
    const label = n.title + (fields['状态'] === '干' && !n.title.includes('干') ? '（干）' : '');
    return { ...n, label, fields, source };
  });
  const verified = window.INGREDIENTS;
  const official = n => 'https://nlc.chinanutri.cn/fq/foodinfo/' + n.code + '.html';
  const origin = n => `<a class="origin" href="${official(n)}" target="_blank" rel="noopener noreferrer">中国疾控 · ${esc(n.official)} ↗</a>`;
  const findVerified = id => verified.find(n=>n.id===id || n.alias===id);
  const calc = window.createFoodCalculator({items:verified,official,sourceLinks,tools,esc});
  const wing = verified.find(n=>n.code===881);
  const wingDoc = {id:wing.id,title:wing.label,group:wing.group,content:'中国疾控中心营养与健康所 · 鸡翅的可食部、能量、蛋白质、脂肪、钙和磷'};
  D.nutrition.push(wingDoc);
  foods.splice(7,0,{...wingDoc,label:wing.label,fields:{
    '能量 kcal':String(Math.round(wing.kj/4.184)), '蛋白质 g':String(wing.protein), '脂肪 g':String(wing.fat),
    '钙 mg':String(wing.calcium), '磷 mg':String(wing.phosphorus)
  }});
  const groups = [...new Set(foods.map(n => n.group))];
  const calcLink = n => '#/calculator/'+encodeURIComponent(n.id);
  function ref(n) {
    const match = findVerified(n.id);
    return match ? origin(match) : `<a class="origin" href="${foodLink(n.source)}">仅有整理表 ↗</a>`;
  }
  const officialFoods=verified.map(n=>({...n,fields:{
    '能量 kcal':String(Math.round(n.kj/4.184)), '蛋白质 g':String(n.protein??'—'),
    '脂肪 g':String(n.fat??'—'), '钙 mg':String(n.calcium??'—'), '磷 mg':String(n.phosphorus??'—')
  }}));
  function comparison() {
    const local = !!viewState.local;
    const list = local ? foods.filter(n=>n.source) : officialFoods;
    function picker(id, index) {
      const prev=viewState.pair?.[index];
      const selected=list.some(x=>x.id===prev)?prev:list[index].id;
      return `<select id="${id}" aria-label="${index ? '第二种' : '第一种'}食材">${groups.map(group =>
        `<optgroup label="${esc(group)}">${list.filter(n => n.group === group).map(n =>
          `<option value="${esc(n.id)}"${n.id === selected ? ' selected' : ''}>${esc(n.label)}</option>`).join('')}</optgroup>`).join('')}</select>`;
    }
    return `<div class="compare">
      <div class="compare-source" role="group" aria-label="对比数据来源">
        <button type="button" data-edition="cdc" aria-pressed="${!local}">中国疾控</button>
        <button type="button" data-edition="local" aria-pressed="${local}">知识库原表</button>
      </div>
      <div class="compare-controls">${picker('foodA',0)}<span>与</span>${picker('foodB',1)}</div>
      <div id="pair" aria-live="polite" aria-atomic="true"></div>
      <p class="fine">每 100 g 可食部。— 表示缺项。${local?'斜纹表示范围，数值出自各组原表。':'能量按千焦除以 4.184 换算为千卡，取整显示。'}</p>
    </div>`;
  }
  app.addEventListener('click', e=>{
    const button=e.target.closest('[data-edition]');
    if(!button||button.getAttribute('aria-pressed')==='true') return;
    viewState.local=button.dataset.edition==='local';
    button.closest('.compare').outerHTML=comparison();
    showPair();
    app.querySelector('.compare-source [aria-pressed=true]').focus({preventScroll:true});
  });

  function range(value) {
    const m = /^(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))?\*?$/.exec(value);
    return m && [Number(m[1]), Number(m[2] || m[1])];
  }
  function showPair() {
    const target = document.getElementById('pair');
    if (!target) return;
    const list = viewState.local ? foods : officialFoods;
    const pair = ['foodA','foodB'].map(id => list.find(n => n.id === document.getElementById(id).value));
    viewState.pair = pair.map(n => n.id);
    const rows = metrics.map(metric => {
      const values = pair.map(n => n.fields[metric] || '—');
      const ranges = values.map(range);
      const high = ranges.every(Boolean) && Math.max(...ranges.map(r => r[1]));
      const cells = values.map((v,i) => {
        const [lo, hi] = ranges[i] || [0,0];
        const bar = high ? `<span class="meter" aria-hidden="true" style="--lo:${100*lo/high}%;--hi:${100*hi/high}%"></span>` : '';
        return `<td>${esc(v)}${bar}</td>`;
      });
      return `<tr>${cells[0]}<th scope="row">${esc(metric)}</th>${cells[1]}</tr>`;
    }).join('');
    const link = n => `<th scope="col"><a href="${foodLink(n)}">${esc(n.label)} ↗</a></th>`;
    target.innerHTML = `<table class="pair-table"><caption class="sr-only">每 100 克可食部营养比较</caption>
      <thead><tr>${link(pair[0])}<th scope="col">每 100 g</th>${link(pair[1])}</tr></thead><tbody>${rows}</tbody></table>` +
      `<div class="pair-refs">${pair.map(n=>viewState.local ? `<a class="origin" href="${foodLink(n.source)}">${esc(n.source.title)} ↗</a>` : origin(n)).join('')}</div>` +
      (rows.includes('*') ? '<p class="fine">* 不同版本的数值有差异，详见食材页所附原表。</p>' : '');
  }
  function nutrition() {
    return `<div class="wrap section">
      ${sectionHead('食材营养', '营养')}
      <div class="nutrition-feature"><div><h2>食材对照</h2>
        <p>可切换数据来源。下方各表保留知识库数值，鸡翅取自中国疾控。</p>
        <a class="quiet-link" href="${foodLink(tables[0])}">来源与换算</a>　<a class="btn sm" href="#/calculator">按克计算 →</a></div>${comparison()}</div>
      <div class="food-index">${groups.map(g => {
        const group = foods.filter(n => n.group === g);
        return `<section><div class="row-title"><h2>${esc(g)}</h2><a href="${foodLink(group[0].source)}">知识库原表 →</a></div>
          <div class="table-window" tabindex="0" role="region" aria-label="${esc(g)}营养数据">
          <table class="matrix"><caption>每 100 g 可食部</caption><thead><tr><th scope="col">食材</th>${metrics.map(m => `<th scope="col">${esc(m)}</th>`).join('')}<th scope="col">来源对照</th></tr></thead>
          <tbody>${group.map(n => `<tr><th scope="row"><a href="${foodLink(n)}">${esc(n.label)} ↗</a></th>${metrics.map(m => `<td>${esc(n.fields[m] || '—')}</td>`).join('')}<td>${ref(n)}</td></tr>`).join('')}</tbody></table></div>
          ${group.some(n => metrics.some(m => n.fields[m]?.includes('*'))) ? '<p class="fine">* 各版本数值有差异，见原表脚注。</p>' : ''}</section>`;
      }).join('')}</div>
      <p class="lock-note">主要依据《中国食物成分表》第 6 版，油脂等补充条目的来源见各组原表。成分表数据仅供非商业查阅，缺项不等于零。</p>
    </div>`;
  }

  function library(group) {
    const groups = [...new Set(D.books.map(b => b.group))];
    const list = group ? D.books.filter(b => b.group === group) : D.books;
    return `<div class="wrap section">
      ${sectionHead('典籍与参考书库', '典籍')}
      <div class="filters" style="gap:8px">
        <a class="btn sm ${group ? 'ghost' : ''}" href="#/library">全部</a>
        ${groups.map(g => `<a class="btn sm ${group === g ? '' : 'ghost'}" href="#/library/${encodeURIComponent(g)}">${esc(g)}</a>`).join('')}
      </div>
      <div class="grid cols-3">${list.map(bookCard).join('')}</div><p class="fine">书目依据本地扫描件整理。引文、页码和数值请核对原书。</p>

    </div>`;
  }
  const readingNotes = [
    '查能量与营养支持的基本概念。书中人用数值不用于犬猫。',
    '查分系统检查。读到消化道症状时，区分病史和检查所见。',
    '查皮肤病的图像和文字描述。相似的皮损可能有不同病因。',
    '第一章介绍视诊、听诊等基本检查。可对照就诊记录阅读。',
    '从第一章的问诊部分读起，看看哪些信息需要主人提供。',
    '第一章有犬猫体表部位和方位名称，可以用来描述疼痛或皮损的位置。',
    '按病名查阅。诊断依据和日常观察要分开记录。',
    '先查应用解剖与生理，再读相应系统的疾病章节。',
    '查能量与必需营养素，留意物种、生命阶段和计量单位。',
    '查性味和配伍术语。书中膳方以人为对象。',
    '查本草名称、部位和历史用法。古籍里的动物名还可能指药材。',
    '按材料查传统药膳方例，区分原料、烹调方法和用途。',
    '查人用养生方，注意方名相似时配料可能不同。',
    '按胃肠疾病编排的人用食疗资料。不能据此处理犬猫腹泻。',
    '民间药膳方汇编。可查历史用法，不能据此判断疗效。',
    '查“治未病”等概念的语境，注意区分原文、注解和译文。'
  ];
  function bookCard(b) {
    const i=D.books.indexOf(b);
    const title=b.title.replace(/（全国中医药.*|（插图本.*|Veterinary Clinical Diagnostic/,'');
    return `<article class="book-item" data-book="${i+1}"><h3>${esc(title)}</h3><p>${esc(readingNotes[i])}</p>
</article>`;
  }

  function videos(...indices){
    return indices.map(i=>{
      const [id,title,author]=F.films[i];
      return `<a class="film" href="https://www.bilibili.com/video/${id}/" target="_blank" rel="noopener noreferrer"><span>▷　${esc(title)}</span><small>${esc(author)} · B站 ↗</small></a>`;
    }).join('');
  }
  function guides(){
    return `<div class="wrap section">${sectionHead('日常护理','指南')}
      <div class="editorial-split"><div>${photo('coat','舔爪的猫')}</div><div>
      <nav class="line-list"><a href="#/guides/season">四季养护</a><a href="#/guides/faq">常见问题</a><a href="#/guides/glossary">术语表</a></nav>
      <h2>护理视频</h2><nav class="line-list">${videos(2,3,5)}</nav>
      ${sourceLinks(['oral-cn','care-cn'])}</div></div></div>`;
  }
  const prep={
    dog:['合身的胸背或项圈、牵引绳、身份牌','适合体型的外出箱、睡垫、清洁袋','原有幼犬粮、食碗、水碗、磨牙玩具'],
    cat:['能关牢的航空箱、躲藏窝、抓板','猫砂盆、原用猫砂、砂铲','原有猫粮、食碗、水碗、逗猫棒']
  };
  function column(kind,pet='dog'){
    if(!['dog','cat'].includes(pet))return notFound();
    const dog=pet==='dog',first=kind==='first',title=first?'第一次养宠':'犬猫生产与产后';
    const plan=first?[['采购清单',prep[pet]],['到家待办清单',[
      '收起电线、药品和清洁剂，检查门窗与阳台。',
      dog?'安排安静的休息区，睡醒和饭后带到固定地点排便。':'先留一间安静的房间，食水远离猫砂盆。猫躲起来时别强行抱出。',
      '沿用原来的食物和餐次，记录进食、饮水和排便。'
    ]],['首周待办',[
      '整理原有病历、疫苗和驱虫记录，预约体检。',
      dog?'向当地主管部门核对养犬登记要求，和兽医确认免疫计划及外出范围。':'多猫家庭先分区安置，准备比猫数多一个的猫砂盆。',
      '存好夜间急诊电话，确认地址和路线。'
    ]]]:[['产前待办',[
      '与兽医确认预产期、复诊安排和夜间转诊医院。',
      '备好安静的产窝、干净垫巾、电子秤和运输箱。',
      '把检查报告、急诊电话和行车路线放在一起。'
    ]]];
    const key=kind+'-'+pet+'-';
    const todos=plan.map(([heading,rows],i)=>`<section class="todo"><h2>${heading}</h2>${rows.map((q,j)=>{
      const id=key+i+j;
      return `<label class="tick"><input type="checkbox" data-check="${id}" ${noteDrafts.has('label'+id)?'checked':''}>${esc(q)}</label>`;
    }).join('')}</section>`).join('');
    const emergency=first?(dog?'反复干呕、腹部胀大或呼吸费力，立即急诊。':'反复蹲盆却尿不出，或张口喘气，立即急诊。'):'幼崽卡住、大量出血、剧痛或倒地，立即联系急诊。不要牵拉幼崽或自行用催产药。';
    const tips=first?`<h2>常见情况</h2><dl class="brief">
      <dt>${dog?'夜间叫唤':'躲在床下'}</dt><dd>${dog?'先排查排便需求和不适，保持环境安静，不要责罚。':'保留藏身处，留意食物、水和猫砂盆有没有用过。'}</dd>
      <dt>拒食、呕吐或腹泻</dt><dd>幼龄动物出现这些变化，尽快联系兽医。明显虚弱、便血或呼吸困难，立即急诊。</dd></dl>
      <nav class="line-list"><a href="#/journal">饮食记录</a><a href="#/symptoms">亚健康自查</a></nav>`:
    `<h2>产程观察</h2><dl class="brief">
      <dt>开始用力</dt><dd>从腹部明显、反复用力时计时。筑窝和来回走动另记。</dd>
      <dt>紧急信号</dt><dd>${dog?'强烈用力 20 分钟仍未产出幼犬，或第一只幼犬出生前出现绿色分泌物，立即联系急诊。':'强烈用力 20 分钟仍未产出幼猫，立即联系急诊。若已看到幼猫却卡住，马上求助。'}有异常不必等到计时结束。</dd>
      <dt>两次出生之间</dt><dd>${dog?'若怀疑还有幼犬，两只间隔超过 2 小时，立即联系兽医。':'母猫可能暂停用力、照料幼猫。分不清休息还是难产时，立即联系兽医。'}</dd></dl>
      <h2>产后观察</h2><p>留意母${dog?'犬':'猫'}的精神、出血和哺乳情况。逐只记录出生时间、吃奶和每日体重。母体明显虚弱、分泌物恶臭，或幼崽发凉、无力吸奶，立即联系兽医。</p>
      <section class="notes"><h2>产程记录</h2>${fields(['开始用力的时间','每只幼崽的出生时间、体重和吃奶情况','母体状态与异常表现'],key)}</section>`;
    exportText=()=>[title+' · '+(dog?'犬':'猫'),...plan.flatMap(([h,rows],i)=>[h,...rows.map((x,j)=>(noteDrafts.has('label'+key+i+j)?'☑ ':'☐ ')+x)]),...(first?[]:['开始用力','幼崽记录','母体状态'].map((x,i)=>x+'　'+(noteDrafts.get(key+i)||'未记录'))),emergency].join('\n');
    const refs=first?(dog?['newdog','dogday','cndog']:['cncat','newcat']):(dog?['whelp','dogbirth']:['queen','catbirth']);
    return `<article class="wrap section sheet column"><a class="doc-back" href="#/learn">← 食养与养宠</a><h1>${title}</h1>
      <nav class="switcher" aria-label="物种">${['dog','cat'].map(x=>`<a href="#/${kind}/${x}" ${x===pet?'aria-current="page"':''}>${x==='dog'?(first?'养犬':'母犬'):(first?'养猫':'母猫')}</a>`).join('')}</nav>
      <a class="emergency" href="#/guides/urgent"><strong>急诊信号</strong>${emergency}</a>
      ${photo(first?(dog?'puppy':'kitten'):(dog?'nursing':'family'),first?(dog?'幼犬':'幼猫'):(dog?'母犬与幼犬':'母猫与幼猫'))}
      ${todos}${tips}${tools(first?'复制清单':'复制产程记录')}<p class="fine">刷新前请复制或打印。</p>
      ${sourceLinks([...refs,...(first?['urgent-table']:['labor','neonate'])])}
      ${first||dog?`<h2>${first?'养宠视频':'就医案例'}</h2><nav class="line-list">${videos(first?(dog?1:0):4)}</nav>`:''}
      </article>`;
  }

  const aid = window.FIRST_AID;
  const aidPath = id => '#/guides/urgent' + (id ? '/' + id : '');
  const aidForSignal = new Map(aid.cases.flatMap(item => item.signals.map(id => [id, item.id])));
  // 旧版搜索使用红旗列表的序号。保留外部书签的落点。
  const oldAidLinks = ['resp','seizure','injury','vomit','urine','eye','toxin','injury','heat','toxin'];

  const resolveAid = target => oldAidLinks[Number(target)-1] || target;
  function guideUrgent(target) {
    const current = resolveAid(target);
    const kit = current==='kit' || current==='dose';
    const item = aid.cases.find(c=>c.id===current) || aid.cases[0];
    const link = (id,label) => {
      const name = label || (id==='faint'?'心肺复苏':aid.cases.find(c=>c.id===id).menu);
      return `<a class="aid-jump" href="${aidPath(id)}">${esc(name)} →</a>`;
    };
    const sources = keys => `<div class="aid-sources">${keys.map(key=>{
      const ref = aid.sources[key];
      return `<a target="_blank" rel="noopener noreferrer" href="${esc(ref.url)}">${esc(ref.name)} ↗</a>`;
    }).join('')}</div>`;
    const rows = list => `<dl class="aid-rows">${list.map(([sign,action,id])=>
      `<div><dt>${esc(sign)}</dt><dd>${esc(action)}${id?' '+link(id):''}</dd></div>`).join('')}</dl>`;
    const menu = aid.cases.map(c=>`<a href="${aidPath(c.id)}"${!kit && c===item?' aria-current="location"':''}>
      <strong>${esc(c.menu)}</strong><span>${esc(c.first)}</span></a>`).join('');
    const back = '<a href="#/guides/urgent">全部情况 ↑</a>';
    const caseView = c => {
      const steps = `<section><h3>现在怎么做</h3>
        <p class="aid-kit"><b>手边可用</b>${esc(c.tools)}</p>
        <ol>${c.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>
        <p class="aid-avoid">${esc(c.avoid)}${c.next?' '+link(c.next):''}</p></section>`;
      const triage = `<section><h3>快速判断与处置</h3>${rows(c.clues)}</section>`;
      return `<h2>${esc(c.title)}</h2>
        <p class="aid-lead">${esc(c.lead)}${c.jump?' '+link(c.jump):''}</p>
        ${c.priority?steps+triage:triage+steps}
        ${sources(c.refs)}`;
    };
    const kitView = () => `<h2>${aid.kit.title}</h2>
      <p class="aid-lead">呼吸困难、抽搐、昏迷或疑似中毒时，立刻联系急诊，不要试喂药片。${link('medicine','已误服药物')}</p>
      <nav class="aid-skip">${link('dose','直接核对处方片数')}</nav>
      ${aid.kit.sections.map(part=>`<section${part.examples?' data-aid="dose" tabindex="-1"':''}><h3>${esc(part.title)}</h3>
        ${part.rows ? rows(part.rows) : `<p>${esc(part.intro)}</p>
          <p class="aid-avoid">${esc(part.warning)}</p>
          <table class="aid-dose"><caption>犬用奥拉替尼咀嚼片 · 仅核对已有处方</caption>
          <thead><tr>${part.columns.map(x=>`<th scope="col">${esc(x)}</th>`).join('')}</tr></thead>
          <tbody>${part.examples.map(row=>`<tr>${row.map(x=>`<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>
          <p>${esc(part.note)}</p>`}
        ${sources(part.refs)}</section>`).join('')}`;
    return `<div class="wrap section first-aid">
      <header class="aid-head"><h1>犬猫现场急救</h1>${link('kit','家庭药箱与剂量')}</header>
      <p class="aid-alert"><strong>先看反应和呼吸。</strong>叫不醒且没有正常呼吸，立即${link('faint','心肺复苏')}　呼吸费力、大出血、抽搐或疑似中毒，立即联系宠物急诊。</p>
      <div class="aid-body"><aside class="aid-index">
        <nav class="aid-menu" aria-label="按突发情况找急救步骤">${menu}</nav>
        <a class="aid-supply" href="${aidPath('kit')}"${kit?' aria-current="location"':''}>家庭药箱与剂量 <span>用品、兽药与片数核对 →</span></a>
      </aside>
      <article class="aid-case" data-aid="${kit?'kit':item.id}" tabindex="-1">
        <nav class="aid-local">${back}${kit?link('medicine','误服药物'):link('kit','家庭药箱与剂量')}</nav>
        ${kit?kitView():caseView(item)}
        <nav class="aid-local">${back}<a href="#/my">选宠物提问 →</a><a href="#/symptoms">亚健康自查 →</a></nav>
      </article></div>
    </div>`;
  }


  function guideSeason() {
    return `<div class="wrap section">${sectionHead('四季养护', '指南')}
      <div class="table-window seasonal" tabindex="0" role="region" aria-label="犬猫四季养护对照">
        <table class="matrix seasons"><caption>犬猫日常照护对照</caption><thead><tr><th scope="col">时节</th><th scope="col">犬</th><th scope="col">猫</th><th scope="col">留意</th></tr></thead><tbody>
        ${W.seasons.map(s => `<tr><th scope="row">${esc(s.name)}</th><td>${esc(s.dog)}</td><td>${esc(s.cat)}</td><td>${esc(s.tip)}</td></tr>`).join('')}</tbody></table>
      </div>
      <a class="quiet-link" href="#/symptoms/heat">犬中暑的表现 →</a>${sourceLinks(["season-dog","season-cat"])}</div>`;
  }

  const faqRefs = [
    ['triage','wsava'],['vca-herb'],['vca-herb','allium'],['vca-supplement','wsava'],
    ['home-diet','wsava'],['home-diet','fediaf'],['senior-care'],['season-dog','season-cat'],['wsava'],['triage']
  ];
  function guideFaq() {
    return `<div class="wrap section">${sectionHead('常见问题', '指南')}
      <div class="faq-list">${W.faqs.map((f, i) => `<details class="faq-item"><summary>${esc(f.q)}</summary><div class="faq-a"><p>${esc(f.a)}</p>${sourceLinks(faqRefs[i])}</div></details>`).join('')}</div>
</div>`;
  }

  function guideGlossary() {
    return `<div class="wrap section">${sectionHead('术语表', '指南')}
      <dl class="glossary">${W.glossary.map(g => `<div class="gloss-item"><dt>${esc(g.term)}</dt><dd>${esc(g.def)}</dd></div>`).join('')}</dl>${sourceLinks(["wsava","home-diet","flavours","aafco","fediaf"])}<p class="fine">传统术语参见<a href="#/theory">辨证食养</a>与<a href="#/library">《中医药膳学》</a>。</p></div>`;
  }

  function about() {
    return `<div class="wrap section sheet">${sectionHead('关于格物草本网','关于')}
      <p class="opening">格物草本网整理犬猫饮食、日常照护与中兽医学资料。</p>
      <nav class="line-list">
        <a href="#/symptoms">亚健康自查</a>
        <a href="#/nutrition">食材成分与出处</a>
        <a href="#/calculator">按可食重量计算</a>
        <a href="#/library">教材与典籍</a>
        <a href="#/sources">资料来源</a></nav>
      <p>《中医药膳学》《本草纲目》等用来解释传统术语。食谱来自本地整理稿，未经逐份临床验证。品牌页只用于核对标签。</p>
      <p>摄影署名、研究原文和视频出处见<a class="quiet-link" href="#/sources">资料来源</a>。</p>
      ${sourceLinks(['cdc','home-diet','wsava'])}</div>`;
  }

  function setupReader() {
    const prose = app.querySelector('.prose');
    if (!prose) return;
    const heads = [...prose.querySelectorAll('h2')];
    const sidebar = app.querySelector('.doc-sidebar');
    const related = document.createElement('details');
    related.innerHTML = '<summary>同栏其他资料</summary>';
    related.append(...sidebar.querySelectorAll('a'));
    sidebar.replaceChildren();
    if (heads.length > 1) {
      const toc = document.createElement('nav');
      toc.setAttribute('aria-label', '本篇目录');
      toc.innerHTML = heads.map((h,i) => `<button type="button" data-chapter="${i}">${esc(h.textContent)}</button>`).join('');
      heads.forEach((h,i) => {
        h.tabIndex = -1;
        toc.children[i].addEventListener('click', () => {
          h.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
          h.focus({preventScroll:true});
        });
      });
      sidebar.append(toc);
    }
    if (related.querySelector('a')) sidebar.append(related);
    prose.querySelectorAll('table').forEach((table,i) => {
      const label = heads.filter(h => h.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING).at(-1);
      const wrap = document.createElement('div');
      wrap.className = 'table-window';
      wrap.tabIndex = 0;
      wrap.setAttribute('role','region');
      wrap.setAttribute('aria-label', label?.textContent || '数据表 ' + (i+1));
      table.querySelectorAll('thead th').forEach(th => th.scope = 'col');
      table.before(wrap);
      wrap.append(table);
    });
    updateReader();
  }

  function updateReader() {
    const doc = app.querySelector('.doc');
    if (!doc) return;
    const heads = [...doc.querySelectorAll('.prose h2')];
    const current = Math.max(0, heads.findLastIndex(h => h.getBoundingClientRect().top < 145));
    app.querySelectorAll('[data-chapter]').forEach((b,i) => {
      if (current === i) b.setAttribute('aria-current','location');
      else b.removeAttribute('aria-current');
    });
    const room = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--progress', room > 0 ? Math.min(100,100*scrollY/room)+'%' : '100%');
  }
  window.addEventListener('scroll',updateReader,{passive:true});

  function docLayout(items, active, title, kicker, content, back) {
    const pos=items.findIndex(it=>it.id===active);
    const adjacent=[items[pos-1],items[pos+1]];
    return `<div class="wrap section">
      <div class="doc-layout">
        <aside class="doc-sidebar">

          ${items.map(it => `<a href="${it.href}" class="${it.id === active ? 'active' : ''}">${esc(it.label)}</a>`).join('')}
        </aside>
        <article class="doc">
          <a class="doc-back" href="${back}">← ${esc(kicker)}</a>
          <h1>${esc(title)}</h1>

          <div class="prose">${content}</div>
          <nav class="chapter-links" aria-label="前后篇">${adjacent.map((it,i)=>it?`<a href="${it.href}">${i?'下一篇':'上一篇'}　${esc(it.label)}</a>`:'').join('')}</nav>
        </article>
      </div>
    </div>`;
  }

  const articleSources = [
    ['wsava','avma-firstaid'], ['flavours','allium','vca-herb'], ['wsava','senior-care','triage'],
    ['allium','vca-herb','vca-supplement','triage'], ['cdc','bones','wsava','moa-label','aafco','fediaf']
  ];
  function articleDoc(id) {
    const a = D.articles.find(x => x.id === id);
    if (!a) return notFound();
    return docLayout(D.articles.map(x => ({ id: x.id, href: '#/theory/' + encodeURIComponent(x.id), label: x.title })),
      a.id, a.title, '辨证食养', '<p class="interpretation">传统理论导读 · 不能凭单一表现辨证或用药。</p>' + mdToHtml(docMd(a.content)) + (D.articles.indexOf(a)===4?`<p>${origin(wing)}　<a href="${calcLink(wing)}">试算鸡翅 →</a></p>`:'') + '<p class="fine">本站编写。术语参照<a href="#/library">《中医药膳学》与《黄帝内经》</a>。下列链接供核对相关主题。</p>' + sourceLinks(articleSources[D.articles.indexOf(a)] || []), '#/theory');
  }
  function recipeDoc(id) {
    if (id === 'guide') {
      return docLayout([],id,'食谱读法','鲜食食谱',`<h2>计量单位</h2>
        <p>一张表可能写着每日热量，下一张却列整批配料。先找“每日”“每餐”或“整批”，再看食材是生重还是熟重。</p>
        <h2>替换食材</h2><p>原资料把部分火鸡换成鸡胸肉、牡蛎换成贝肉。食材重量一样，营养也可能不同。不要直接照搬原方克数。</p>
        <h2>幼犬和幼猫</h2><p>资料没有给出通用克数。带上当前体重、体况、主粮和补充剂标签，请兽医营养专业人员评估。</p>
        <p><a href="content/recipes/guide.md" download>食谱总说明 ↓</a></p>${sourceLinks(['home-diet','fediaf','aafco'])}`,'#/recipes');
    }
    const r=D.recipes.find(x=>x.id===id);
    if (!r) return notFound();
    const young=r.age.startsWith('幼');
    const refs=['home-diet','fediaf','aafco'];
    if (young) refs.push('balance');
    else if (r.species==='猫') refs.push('judy');
    else if (r.content.includes('Gardner')) refs.push('moss');
    const weight=r.content.match(/^(成年目标体重|体重范围)：.+$/m)?.[0]||'';
    const table=r.content.split('## 4.')[1]?.split('## 5.')[0]?.match(/^(?:\|.*(?:\n|$))+/m)?.[0];
    const where=r.content.match(/^出处：(.+?)(?:（原文|$)/m)?.[1] || r.title;
    const detail = `<p class="interpretation">示例配方。请兽医核算后再喂。</p>
      <h2>适用范围</h2><p>${esc(weight)}</p>
      <p>${young?'幼龄配方没有通用克数。请带上最近几次称重记录。':r.age.startsWith('老年')?'复诊时带上体重变化和最近的检查报告，确认原配方是否仍合适。':'核对实际体重、活动量和绝育情况。下面的折算只对应原稿中的配方。'}</p>
      ${table?'<h2>体重与热量</h2>'+mdToHtml(table):''}
      <h2>配料与出处</h2>
      <p>${esc(where)} · ${esc(D.meta.built)}</p>
      <p><a href="${esc(r.download)}" download>下载食谱原文 ↓</a>　<a href="#/calculator">核对食材重量 →</a></p>
      <details class="original"><summary>原稿与附表</summary>${mdToHtml(docMd(r.content)).replace(/<(\/?)h2>/g,'<$1h3>')}</details>
      <p class="fine">指南仅供查阅评估方法，具体克数见原稿。</p>${sourceLinks(refs)}`;
    return docLayout(D.recipes.map(x=>({id:x.id,href:'#/recipes/'+encodeURIComponent(x.id),label:x.breed+' · '+x.age})),r.id,r.breed+' · '+r.age,'鲜食食谱',detail,'#/recipes');
  }

  function nutritionBody(n) {
    const food = foods.find(x => x.id === n.id);
    if (!food) {
      const refs=foods.filter(x=>x.source===n || (n.id==='nut-畜禽肉与内脏' && x.id===wing.id));
      return `<div class="fine">知识库 · 互联网狗饭食谱 / 各食物营养成分表 / ${esc(n.id.slice(4))}.md</div>
        ${refs.length ? `<details class="references"><summary>逐项查出处</summary>${refs.map(x=>`<p>${esc(x.label)}　${findVerified(x.id)?ref(x):'仅有本地资料，未核对到同名同状态的官方条目'}</p>`).join('')}</details>`:''}
        ${mdToHtml(docMd(n.content))}${sourceLinks(['cdc','home-diet'])}`;
    }
    const entry=findVerified(n.id);
    const original = food.source ? `<a href="${foodLink(food.source)}">知识库 · ${esc(food.source.title)}</a>`:'';
    const old = food.source ? mdToHtml(n.content.split('## 使用提示')[0].replace('营养数据（每 100 g 可食部，生鲜为主）','知识库记录 · 每 100 g 可食部')) : '';
    if (!entry) return `<p>尚未找到品名、状态一致的官方条目，仅展示知识库记录，不参与计算。</p>${original}${old}`;
    const off = [Math.round(entry.kj/4.184),entry.protein,entry.fat,entry.calcium,entry.phosphorus];
    return `<p>${origin(entry)}　<a class="btn sm" href="${calcLink(entry)}">按官网数据计算 →</a></p>
      <p class="fine">官网食部比例 ${esc(entry.edible)}，每 100 g 可食部能量 ${entry.kj} kJ。下表用 4.184 换算千卡后取整。</p>
      ${entry===wing?`<p class="interpretation">先去骨，再称重。不要把整只鸡翅的重量当作可食重量。<a href="${W.sources.find(x=>x.id==='bones').url}" target="_blank" rel="noopener">上海市农业农村委员会 · 犬的骨头误食风险 ↗</a></p>`:''}
      <table><thead><tr><th>每 100 g</th><th>官网 · ${esc(entry.label)}</th>${original?'<th>知识库</th>':''}</tr></thead>
      <tbody>${metrics.map((m,i)=>`<tr><td>${esc(m)}</td><td>${off[i]??'—'}</td>${original?`<td>${esc(food.fields[m] || '—')}</td>`:''}</tr>`).join('')}</tbody></table>
      <p class="fine">— 表示无数值。官网品名、加工状态或版本与整理表可能不同，计算器只取官网一列。</p>
      ${original?`<p>${original}</p><details><summary>完整记录及脚注</summary>${old}<p>Tr 和 * 的含义请查原表脚注。</p></details>`:''}`;
  }

  function nutritionDoc(id) {
    const n = D.nutrition.find(x => x.id === id);
    if (!n) return notFound();
    return docLayout(D.nutrition.map(x => ({ id: x.id, href: '#/nutrition/' + encodeURIComponent(x.id), label: x.title })),
      n.id, n.title, '食材营养', nutritionBody(n), '#/nutrition');
  }
  function notFound() {
    return `<div class="wrap section" style="text-align:center"><h2 class="section-title">没有找到这个页面</h2><p><a class="btn" href="#/home">返回首页</a></p></div>`;
  }

  /* ---------- 路由 ---------- */
  const viewState = {};
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  // hash 改变后，上一页的滚动事件可能先于新页面的渲染到达。
  let renderedHref;
  function savePosition() {
    if (renderedHref === location.href && history.state?.y !== scrollY) {
      history.replaceState({ ...history.state, y: scrollY }, '');
    }
  }
  window.addEventListener('scrollend', savePosition);
  document.addEventListener('click', e => {
    if (e.target.closest('a[href]')) savePosition();
  }, true);
  if (!('onscrollend' in window)) {
    let timer;
    window.addEventListener('scroll', () => {
      clearTimeout(timer);
      timer = setTimeout(savePosition, 100);
    }, {passive:true});
  }

  function route() {
    renderedHref = location.href;
    const restoreY = history.state?.y || 0;
    let hash;
    try { hash = decodeURIComponent(location.hash.replace(/^#\/?/, '')); }
    catch { hash = 'invalid'; }
    const parts = hash.split('/').filter(Boolean);
    exportText = null;
    let html, key = 'home';
    switch (parts[0] || "home") {
      case 'learn': html=learn(); key='learn'; break;
      case 'first': html=column('first',parts[1]); key='first'; break;
      case 'birth': html=column('birth',parts[1]); key='birth'; break;
      case 'meals': html=meals(); key='meals'; break;
      case 'my': html=window.MyPets.view(); key='my'; break;
      case 'journal': html=journal(); key='journal'; break;
      case 'home': html = home(); break;
      case 'symptoms': html = parts[1] ? symptomDetail(parts[1],parts[2]) : symptoms(); key = 'symptoms'; break;
      case 'series': html = parts[1] ? seriesDetail(parts[1]) : series(); key = 'series'; break;
      case 'guides':
        if (!parts[1]) html = guides();
        else if (parts[1] === 'urgent') html = guideUrgent(parts[2]);
        else if (parts[1] === 'season') html = guideSeason();
        else if (parts[1] === 'faq') html = guideFaq();
        else if (parts[1] === 'glossary') html = guideGlossary();
        else html = notFound();
        key = 'guides'; break;
      case 'sources': html = sources(); key = 'sources'; break;
      case 'theory': html = parts[1] ? articleDoc(parts[1]) : theory(); key = 'theory'; break;
      case 'recipes': html = parts[1] ? recipeDoc(parts[1]) : recipes(); key = 'recipes'; break;
      case 'calculator':
        key='calculator'; html=calc.view(parts[1]); exportText=calc.copy; break;
      case 'nutrition': html = parts[1] ? nutritionDoc(parts[1]) : nutrition(); key = 'nutrition'; break;
      case 'library': html = library(parts[1] || ''); key = 'library'; break;
      case 'about': html = about(); key = 'about'; break;
      default: html = notFound();
    }
    const parent = key==='my'?'my':key==='home'?'home':(key==='symptoms'||hash==='guides/urgent'||hash.startsWith('guides/urgent/'))?'symptoms':key==='series'?'series':'learn';
    document.body.classList.toggle('at-home',key==='home');
    const backTo = key==='guides' && parts[1]
      ? (parts[1]==='urgent' ? null : ['guides','日常护理'])
      : parent==='learn' && key!=='learn' && !html.includes('class="doc-back"') ? ['learn','食养与养宠'] : null;
    if (backTo) html=html.replace(/<([a-z]+) class="wrap section[^"]*">/,m=>m+`<a class="doc-back" href="#/${backTo[0]}">← ${backTo[1]}</a>`);
    app.dataset.page = key;
    app.innerHTML = html;
    if(key==='home' && app.querySelector('#homeAssistant')) window.MyPets.mount(app.querySelector('#homeAssistant'),true);
    if(key==='my') window.MyPets.mount(app.querySelector('#myContent'));
    if(document.getElementById('lookup')) filterSignals();
    if (key==='calculator') calc.mount(app.querySelector('.calc'));
    showPair();
    setupReader();
    document.title = (app.querySelector('h1')?.textContent || '资料查询') + ' · 格物草本网';
    document.querySelectorAll('[data-nav]').forEach(a => {
      if (a.classList.toggle('active', a.dataset.nav === parent)) a.setAttribute('aria-current',key===parent && !parts[1] ? 'page' : 'location');
      else a.removeAttribute('aria-current');
    });
    closeSearch();
    if (key === 'recipes' && !parts[1]) {
      if (viewState.recipes) ['fSpecies','fAge','fBreed','fText'].forEach((id,i) => {
        document.getElementById(id).value = viewState.recipes[i];
      });
      applyRecipeFilters();
    }
    const locator = {faq:'.faq-item',glossary:'.gloss-item',season:'.seasons tbody tr'};
    const aidId = resolveAid(parts[2]);
    const match = key==='guides' && parts[1]==='urgent' && aidId
      ? [...app.querySelectorAll('[data-aid]')].find(el=>el.dataset.aid===aidId)
      : key==='guides' && parts[2] && Object.hasOwn(locator,parts[1])
      ? app.querySelectorAll(locator[parts[1]])[Number(parts[2])-1]
      : key==='library' && parts[2] ? app.querySelector('[data-book="'+Number(parts[2])+'"]')
      : key==='sources' && parts[1] ? [...app.querySelectorAll('[data-source]')].find(a=>a.dataset.source===parts[1]) : null;
    if (match?.hasAttribute('data-aid')) {
      if (restoreY) window.scrollTo({top:restoreY,behavior:'instant'});
      else match.scrollIntoView({block:'start',behavior:'instant'});
      const active = app.querySelector('.aid-index [aria-current]');
      if(active) {
        const panel = active.closest('.aid-index');
        if(panel.scrollHeight>panel.clientHeight) panel.scrollTop=active.offsetTop-(panel.clientHeight-active.offsetHeight)/2;
      }
      match.focus({preventScroll:true});
      return;
    }
    if(match) {
      if(match.matches('details')) match.open=true;
      match.classList.add('found-item');
    }
    if (match && !restoreY) match.scrollIntoView({block:'center', behavior:'instant'});
    else window.scrollTo({ top: restoreY, behavior: 'instant' });
    if (location.hash) app.focus({preventScroll:true});

  }

  /* ---------- 筛选事件（委托） ---------- */
  document.addEventListener('change', (e) => {
    if (['foodA','foodB'].includes(e.target.id)) showPair();
    if (['fSpecies', 'fAge', 'fBreed'].includes(e.target.id)) applyRecipeFilters();
  });
  document.addEventListener('input', (e) => { if (e.target.id === 'fText') applyRecipeFilters(); });

  /* ---------- 搜索 ---------- */
  const panel = document.getElementById('searchPanel');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  const index = [
    {kind:'我的',title:'宠物档案与宠物助手',text:'我的 宠物 建档 Agent 提问 咨询',href:'#/my'},
    {kind:'工具',title:'饮食记录',text:'一日三餐 记账 零食 加餐',href:'#/journal'},
    {kind:'食养',title:'犬的一日饮食',text:'自制 日粮 狗饭 猫饭 草本 食谱',href:'#/meals'},
    ...sections.map(([,title,r])=>({kind:'栏目',title,text:'',href:'#/'+r})),
    {kind:'专栏',title:'第一次养宠',text:'新手养猫 养狗 购买清单 到家第一周',href:'#/first'},
    {kind:'专栏',title:'犬猫生产与产后',text:'怀孕 分娩 难产 生孩子 孕期 哺乳 幼猫 幼犬 急诊',href:'#/birth'},
    ...F.films.map(([id,title,author],i)=>({kind:'哔哩哔哩',title,text:author+' 视频 B站',href:i===4?'#/birth/dog':i<2?'#/first/'+(i?'dog':'cat'):'#/guides'})),
    {kind:'工具',title:'食材计算器',text:'食物 克重 热量 能量 蛋白质 脂肪 钙 磷',href:'#/calculator'},
    {kind:'课堂',title:'中兽医学课堂',text:'题库 练习 考试 错题本 学习',href:'course.html'}
  ];
  allSignals.forEach(s => index.push({ signal:s, kind: urgent.has(s.id)?'立即急诊':'亚健康自查', title: (s.species!=='犬猫'&&!s.title.startsWith(s.species)?s.species+' · ':'')+s.title, text: s.observe, href: '#/symptoms/' + s.id }));
  W.series.forEach(s => index.push({ kind: '保健系列', title: directions[s.id], text: s.title + s.need + s.intro + s.herb + s.product.name + s.product.ingredients, href: '#/series/' + s.id }));
  (W.faqs || []).forEach((f,i) => index.push({ kind: '常见问题', title: f.q, text: f.a, href: '#/guides/faq/' + (i+1) }));
  (W.glossary || []).forEach((g,i) => index.push({ kind: '术语', title: g.term, text: g.def, href: '#/guides/glossary/' + (i+1) }));
  (W.seasons || []).forEach((s,i) => index.push({ kind: '四季养护', title: s.name + '季养护', text: s.dog + s.cat + s.tip, href: '#/guides/season/' + (i+1) }));
  index.push({kind:'指南',title:'犬猫现场急救',text:'急诊指引 突发情况',href:aidPath()});
  index.push({kind:'现场急救',title:aid.kit.title,text:'家用物品 · 兽药规格核对 · 人药误服',terms:aid.kit.title+' '+aid.kit.keywords,species:'犬猫',href:aidPath('kit')});
  index.push({kind:'用药核对',title:'犬用奥拉替尼 · 片数示例',text:'仅核对兽医已开的处方',terms:'犬用奥拉替尼 半片 剂量 片数 毫克 规格',species:'犬',href:aidPath('dose')});
  aid.cases.forEach(item => index.push({
    kind:'现场急救', title:item.title, href:aidPath(item.id), text:item.first+' · '+item.tools,
    terms:[item.menu,item.title,item.keywords,...item.signals.map(id=>aliases[id])].join(' ').toLowerCase(),
    species:item.species || '犬猫'
  }));
  W.sources.forEach(s => index.push({ kind: '资料依据', title: s.title, text: s.kind + s.note, href: '#/sources/' + s.id }));
  D.articles.forEach(a => index.push({ kind: '辨证食养', title: a.title, text: a.content, href: '#/theory/' + encodeURIComponent(a.id) }));
  D.recipes.forEach(r => index.push({ kind: '鲜食食谱', title: r.title, text: `${r.species} ${r.age} ${r.breed} ${r.content}`, href: '#/recipes/' + encodeURIComponent(r.id) }));
  if (D.recipeGuide) index.push({ kind: '食谱说明', title: '猫犬食养食谱库 · 总说明', text: D.recipeGuide, href: '#/recipes/guide' });
  verified.forEach(n => index.push({kind:'按克计算',title:n.label+' · 食材计算器',text:n.official+' 中国疾控',href:calcLink(n)}));
  D.nutrition.forEach(n => index.push({ kind: '食材营养', title: n.title, text: n.content, href: '#/nutrition/' + encodeURIComponent(n.id) }));
  D.books.forEach((b,i) => index.push({ kind: '典籍', title: b.title, text: `${b.group} ${readingNotes[D.books.indexOf(b)]}`, href: '#/library/'+encodeURIComponent(b.group)+'/' + (i+1) }));


  function runSearch() {
    const q = input.value.trim().toLowerCase().replace(/^机翅$/, '鸡翅');
    if (!q) { results.innerHTML = '<div class="search-empty"><a class="quiet-link" href="#/my">我的宠物</a>　<a class="quiet-link" href="#/calculator">食材计算器</a>　<a class="quiet-link" href="#/guides/urgent">犬猫现场急救</a>　<a class="quiet-link" href="course.html">课堂</a></div>'; return; }
    const aidQuery = normalizeQuery(q).replace(/怎么(办|处理|急救)|是什么原因|是怎么回事|怎么回事/g,'') || q;
    const species = pickSpecies(q);
    const hits = index.filter(x => x.terms
      ? !/^(猫|狗|犬|猫咪|狗狗)$/.test(q) && (species==='全部'||x.species.includes(species)) && x.terms.includes(aidQuery)
      : x.signal ? !/^(猫|狗|犬|猫咪|狗狗)$/.test(q)&& (species==='全部'||x.signal.species.includes(species))&&matches(x.signal,q) : (x.title + x.text).toLowerCase().includes(q))
      .sort((a,b) => Number(b.kind==='现场急救' && !b.href.endsWith('/kit'))-Number(a.kind==='现场急救' && !a.href.endsWith('/kit')) || Number(!!b.terms)-Number(!!a.terms) || Number(b.kind==='立即急诊')-Number(a.kind==='立即急诊') || Number(b.title.toLowerCase().includes(q)) - Number(a.title.toLowerCase().includes(q)));
    results.innerHTML = hits.length ? hits.slice(0, 20).map(h => {
      const pos = h.text.toLowerCase().indexOf(q);
      const snip = pos >= 0 ? h.text.slice(Math.max(0, pos - 20), pos + 40).replace(/[#|*\s]+/g, ' ') : '';
      return `<a class="search-result" href="${esc(h.signal?visitPath(h.signal,pickSpecies(q)):h.href)}"><span class="kind">${esc(h.kind)}</span><span class="title">${esc(h.title)}</span><span class="snippet">${h.terms ? esc(h.text) : !h.signal && snip ? esc(snip) + "…" : ""}</span></a>`;
    }).join('') + (hits.length > 20 ? `<div class="search-empty">还有 ${hits.length - 20} 条结果，请缩小关键词</div>` : '')
      : '<div class="search-empty">没有找到相关资料</div>';
  }
  let priorFocus;
  function openSearch() {
    if (panel.open) return;
    priorFocus = document.activeElement;
    panel.showModal();
    input.focus();
    runSearch();
  }
  function closeSearch() {
    if (!panel.open) return;
    panel.close();
    (priorFocus && priorFocus !== document.body && priorFocus.isConnected ? priorFocus : document.getElementById('searchOpen')).focus({preventScroll:true});
  }
  panel.addEventListener('cancel', e => { e.preventDefault(); closeSearch(); });
  panel.addEventListener('click', e => {
    const link=e.target.closest('a');
    if (e.target === panel || link) closeSearch();
    if (link && link.href===location.href) {
      e.preventDefault();
      history.replaceState(null,'');
      route();
    }
  });
  document.getElementById('searchOpen').addEventListener('click', openSearch);
  document.getElementById('searchClose').addEventListener('click', closeSearch);
  input.addEventListener('input', runSearch);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (panel.open) { e.preventDefault(); closeSearch(); }
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
  });
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#/"]');
    if (link && link.hash === location.hash && !e.ctrlKey && !e.metaKey) {
      if (link.hash.startsWith('#/guides/urgent/')) {
        e.preventDefault();
        history.replaceState(null,'');
        route();
      } else window.scrollTo({top:0,behavior:'instant'});
    }
  });
  window.addEventListener('hashchange', route);
  route();
})();
