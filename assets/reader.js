// 课内图解与四季长卷。所有状态只属于当前阅读页。
window.createReader = function (main, {seasons,chapters,balance}) {
 const buttons=(labels,current,op)=>labels.map((s,i)=>`<button type="button" data-read-op="${op}" data-index="${i}" aria-pressed="${current===i}">${s}</button>`).join('');
 const source='https://www.metmuseum.org/art/collection/search/45673';
 function seasonView(i){
   const [name,weather,element,air,pulse,scene,text,pic]=seasons[i];
   return `<div class="folio-scene">
     <img src="assets/art/DP2053${pic}.jpg" alt="${scene}" width="950" height="450">
     <span aria-hidden="true">${name}</span>
    </div>
    <div class="season-switch" aria-label="四季">${buttons(seasons.map(x=>x[1]),i,'season')}</div>
    <div aria-live="polite" class="year-text">
     <h3>${weather} · ${pulse}</h3><p>${text}</p>
     <p>${i<2?'春夏，教材用“向外”形容气血趋向体表的变化。':'秋冬，教材用“向里”形容气血趋向收敛的变化。'}在五行归类表里，${name}配${element}，对应${air}。</p>
    </div>`;
 }
 function year(){
   return `<section class="year-panel">
    <h2>一年里的阴阳变化</h2>
    <p>从冬到春，天气渐暖。从夏到秋，天气渐凉。教材用“消”说减弱，用“长”说增强。平衡也会随季节变化。</p>
    <div class="season-body">${seasonView(0)}</div>
    <details class="season-more"><summary>一年四季，五行表里为什么有五季？</summary>
     <p>讲四季时，用春、夏、秋、冬。讲五行归类时，教材另列“长夏”，把湿、土放在这一列。两张表的分法不同。</p>
     <table><thead><tr><th>五季</th>${[...'春夏', '长夏','秋','冬'].map(v=>`<th>${v}</th>`).join('')}</tr></thead><tbody>
     <tr><th>五行</th>${[...'木火土金水'].map(v=>`<td>${v}</td>`).join('')}</tr>
     <tr><th>五气</th>${[...'风暑湿燥寒'].map(v=>`<td>${v}</td>`).join('')}</tr></tbody></table>
     <p>第五章讲六气时还列出火。季节只提供背景，不能单靠季节或一项脉象判断疾病。</p>
     <a href="#/learn/liuyin">六气和六淫 →</a>
    </details>
    <div class="bookline">《中兽医学》第四版 · 绪论、第一章、第五章、第六章<br>
    <a href="${source}" target="_blank" rel="noopener">图 · 明代佚名《四季山水》局部，大都会艺术博物馆 ↗</a></div>
   </section>`;
 }
 function scaleView(i){
   const [,term,text,yin,yang]=balance[i];
   const bar=(label,state)=>`<div class="scale-row"><b>${label}</b><span><i class="bar-${state}"></i></span><small>${{盛:'偏盛',衰:'不足',常:'原位'}[state]}</small></div>`;
   return `<div class="scale-options">${buttons(balance.map(row=>row[0]),i,'balance')}</div>
    <div aria-live="polite"><div class="scale-bars">${bar('阴',yin)}${bar('阳',yang)}</div><h3>${term}</h3><p>${text}</p></div>`;
 }
 function scale(){
   return `<section class="book-example"><h2>同样是寒，怎么还分虚实？</h2>
   <div class="scale-body">${scaleView(0)}</div>
   <div class="bookline">《中兽医学》第四版 · 第一章 · 阴阳偏盛与偏衰。虚线为比较起点，长短仅作示意。</div>
   </section>`;
 }
 function drawing(id,i,row){
   const [,from,action,to]=id==='yinyang'?[row[0],row[1],'',row[2]]:row;
   if(id==='yinyang'&&i<2){
     return `<svg viewBox="0 0 360 190" role="img" aria-label="动物侧面分区，${from}属阳，${to}属阴">
     <defs><clipPath id="trunk"><path d="M93 62 Q118 39 162 48 Q200 54 246 46 Q280 41 290 68 Q300 110 260 122 Q176 147 113 121 Q86 112 93 62Z"/></clipPath></defs>
     <g fill="#bcbaa6" stroke="#847c67" stroke-width="1.3" stroke-linejoin="round">
     <path fill="#938f7b" d="M143 117L148 141L136 151H158L165 114M229 109L245 141L231 151H258L257 108Z"/>
     <path d="M126 68Q83 61 78 32L66 15L64 32Q48 33 42 50L18 58Q20 77 53 73L104 107Z"/>
     <path d="M66 36L87 46L76 69Q58 66 66 36M113 105L110 148L94 157L124 157L140 112M244 109L275 143L258 157L291 157L291 136L273 98M280 61Q328 71 331 29Q351 83 287 87"/></g>
     <circle cx="54" cy="48" r="3" fill="#27382e"/><ellipse cx="21" cy="60" rx="6" ry="4" fill="#27382e"/>
     <g clip-path="url(#trunk)"><rect width="300" height="160" fill="${i?'#c9cbbc':'#a35532'}"/>
     <rect x="78" y="84" width="220" height="60" fill="#305c50"/>${i?'<rect x="78" y="84" width="93" height="60" fill="#a35532"/>':''}</g>
     <g style="fill:white;font-size:15px">${i?'<text x="133" y="109">胸 · 阳</text><text x="222" y="109">腹 · 阴</text>':'<text x="190" y="72">背 · 阳</text><text x="190" y="111">胸腹 · 阴</text>'}</g>
     </svg>`;
   }
   const dual=['bagang','yinyang'].includes(id);
   const up=id==='zangfu'&&i===1,down=id==='zangfu'&&(i===0||i===3);
   const y1=up?111:down?53:82,y2=164-y1;
   const left=dual&&(id==='yinyang'||i===3)?'阳':'';
   const right=left?'阴':'';
   const label=(x,y,t,cls='')=>`<text x="${x}" y="${y}" class="${cls}" font-size="${t.length>5?14:t.length>3?17:22}">${t}</text>`;
   const pair=(x,y,t,caption,cls)=>`<g class="${cls}"><rect x="${x-58}" y="${y-31}" width="116" height="62" rx="11"/>${label(x,y+7,t)}${caption?label(x,y-42,caption,'cap'):''}</g>`;
   const line=`M127 ${y1} C177 ${y1} 183 ${y2} 232 ${y2}`;
   return `<svg viewBox="0 0 360 164" role="img" aria-label="${[left,from,action,to,right].filter(Boolean).join('，')}">
     <defs><marker id="reader-tip" orient="auto" markerWidth="6" markerHeight="6" refX="5" refY="3"><path d="M0 0L6 3L0 6Z" fill="#886333"/></marker></defs>
     ${pair(68,y1,from,left,'start')}${pair(292,y2,to,right,'end')}
     ${dual?`<path d="M180 55v54" stroke="#ab906b" stroke-dasharray="3 4"/>${id==='bagang'?label(180,38,action):''}`:
      `<path d="${line}" fill="none" stroke="#886333" stroke-width="2" marker-end="url(#reader-tip)"/>
       <circle class="flow-dot" r="4.3" fill="#a44726"><animateMotion dur="2s" repeatCount="2" path="${line}"/></circle>
       ${label(180,up||down?33:61,action)}`}
   </svg>`;
 }
 function panel(id,i){
   const chapter=chapters[id],row=chapter.steps[i];
   return `<div class="reading-choices">${buttons(chapter.steps.map(x=>x[0]),i,'step')}</div>
    <div class="reading-figure" aria-live="polite">${drawing(id,i,row)}<p>${row.at(-1)}</p></div>`;
 }
 function example(id){
   const chapter=chapters[id], [prompt,a,b]=chapter.check;
   return `<section class="book-example" data-unit="${id}">
    <h2>${chapter.title}</h2><p>${chapter.intro}</p>
    <div class="unit-steps">${panel(id,0)}</div>
    <div class="book-check"><strong>${prompt}</strong><div>${buttons([a,b],-1,'answer')}</div><p role="status"></p></div>
    <div class="bookline">《中兽医学》第四版 · ${chapter.source}</div>
   </section>`;
 }
 main.addEventListener('click',e=>{
   const b=e.target.closest('[data-read-op]');
   if(!b)return;
   const op=b.dataset.readOp,i=Number(b.dataset.index),unit=b.closest('[data-unit]');
   if(op==='balance'){
     const host=b.closest('.scale-body');
     host.innerHTML=scaleView(i);
     host.querySelectorAll('button')[i].focus({preventScroll:true});
     return;
   }
   if(op==='answer'){
     const [,,,correct,why]=chapters[unit.dataset.unit].check;
     const check=unit.querySelector('.book-check');
     check.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));
     check.querySelector('[role=status]').textContent=(correct===i?'答对了。':'再想一想。')+why;
     check.classList.toggle('miss',i!==correct);return;
   }
   const host=b.closest('.season-body,.unit-steps');
   host.innerHTML=op==='season'?seasonView(i):panel(unit.dataset.unit,i);
   host.querySelectorAll('button')[i].focus({preventScroll:true});
 });
 return {year,example,scale};
};
