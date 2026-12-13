window.createClassLabs = function({items}, lessons, record) {
 const root=document.getElementById('courseMain');
 const $=s=>root.querySelector(s);
 let lab,rows,step,reveal,mistake,teacher,projected=false,assisted,rule=0,start=0,pressure,visited,shown;
 const btn=(action,label,active)=>`<button type="button" data-lab="${action}" ${active==null?'':'aria-pressed="'+active+'"'}>${label}</button>`;
 const pages=l=>'讲义第 '+l.page+(l.end?'–'+l.end:'')+' 页';
 const index=(done={})=>`<section class="panel lab-index"><h2>互动练习</h2><nav>${items.map(l=>`<a href="#/lab/${l.id}">${l.title}<span>${done[l.id]?'✓':'→'}</span></a>`).join('')}</nav></section>`;
 const marks=(names,active)=>names.map((name,i)=>btn('tab:'+i,name,i===active)).join('');
 const signs=[...'木火土金水'],rules=['生','克','乘','侮'];
 function reset(){
   step=0;reveal=false;mistake='';assisted=projected||teacher;pressure=0;visited=[0];shown=1;
   rows=lab.rows;
   if(lab.id==='yinyang'){
     const at=i=>signs[(start+i*[1,2,2,3][rule])%5];
     rows=Array.from({length:5},(_,i)=>[at(i)+' '+rules[rule]+' ？',at(i+1),at(i)+rules[rule]+at(i+1)+'。'+['相生，前一个滋养后一个。','相克，彼此制约。','相乘，方向和克一样，克得太过。','相侮，方向和克相反。'][rule]]);
   }
 }
 function view(id,mode){
   teacher=mode;
   lab=items.find(x=>x.id===id)||items.find(x=>x.id===({herbs:'formula',dry:'zangfu',tlc:'pulse',safety:'formula'})[id])||items[0];
   rule=start=0;reset();
   const lesson=lessons.find(l=>l.id===(lab.lesson||lab.id));
   const next=items[(items.indexOf(lab)+1)%items.length];
   return `<section class="lab">
    <div class="lab-bar"><a href="#/${teacher?'teacher':'overview'}">← ${teacher?'教师工作台':'课堂'}</a>
    <select aria-label="切换练习" id="labSelect">${items.map(l=>`<option value="${l.id}" ${l===lab?'selected':''}>${l.title}</option>`).join('')}</select>
    ${btn('project',projected?'退出投屏':'投屏模式',projected)}</div>
    <article class="lab-sheet"><header><div><small>${pages(lab)}</small><h1>${lab.title}</h1></div>${btn('reset','重来')}</header>
    <div id="labBench"></div></article>
    <div class="lab-foot"><a href="#/learn/${lesson.id}">${lesson.title}</a><a href="#/lab/${next.id}">${next.title} →</a></div>
    <p class="source-note">《中兽医学》讲义 · 传统理论示意，仅供课堂学习。</p></section>`;
 }
 function diagram(title,body){
   return `<svg role="img" aria-label="${title}" viewBox="0 0 360 282" class="board"><defs><marker id="tip" orient="auto" markerWidth="6" markerHeight="6" refX="5" refY="3"><path d="M0 0L6 3L0 6Z" fill="currentColor"/></marker></defs>${body}</svg>`;
 }
 function wheel(n){
   const pts=signs.map((_,i)=>[180+122*Math.sin(i*2*Math.PI/5),143-116*Math.cos(i*2*Math.PI/5)]);
   const path=[start,...rows.slice(0,n).map(r=>signs.indexOf(r[1]))];
   return `<div class="lab-tabs">${marks(['相生','相克','相乘','相侮'],rule)}</div><div class="orbit">
    ${diagram('五行'+rules[rule],'<circle cx="180" cy="143" r="116" fill="none" stroke="#b6c5b6" stroke-dasharray="3 6"/>'+path.slice(1).map((v,i)=>{
      const [x,y]=pts[path[i]],[a,b]=pts[v],d=Math.hypot(a-x,b-y);
      return `<path class="lit" d="M${x} ${y}L${a-(a-x)*29/d} ${b-(b-y)*29/d}" marker-end="url(#tip)"/>`;
    }).join(''))}
    ${pts.map(([x,y],i)=>`<button style="left:${x/3.6}%;top:${y/2.82}%" data-lab="pick:${i}" aria-pressed="${i===path.at(-1)}">${signs[i]}</button>`).join('')}</div>
    <label>起点 <select id="wheelStart">${signs.map((v,i)=>`<option value="${i}" ${i===start?'selected':''}>${v}</option>`).join('')}</select></label>`;
 }
 function water(n){
   const points=[[45,40,'胃肠'],[180,40,'脾'],[180,112,'肺'],[308,112,'全身'],[180,185,'肾'],[180,255,'膀胱']];
   const edges=['M80 40H142','M180 60V89','M215 112H270','M180 132V162','M145 185C68 185 68 112 142 112','M180 205V232'];
   return diagram('肾主水 · '+rows.slice(0,n).map(r=>r[1]).join('、'),edges.map((d,i)=>`<path class="${i<n?'lit':'unlit'}" d="${d}" marker-end="url(#tip)"/>`).join('')+
    points.map(([x,y,label],i)=>`<g transform="translate(${x} ${y})" class="${[0,1,2,3,4,6][i]<=n?'known':'gap'}"><rect x="-34" y="-19" width="68" height="38" rx="10"/><text y="6">${[0,1,2,3,4,6][i]<=n?label:'？'}</text></g>`).join('')+
    [[1,122,77,'上输'],[2,244,101,'布散'],[3,225,154,'肃降'],[4,55,154,'回流'],[5,225,226,'下注']].map(([i,x,y,t])=>`<text x="${x}" y="${y}" class="edge" opacity="${n>i?1:.35}">${t}</text>`).join(''));
 }
 function pulse(row){
   const names=['轻按','中按','重按'];
   return diagram('脉感强弱',row[3].map((v,i)=>{
     const y=52+i*84;
     const wave=Array.from({length:5},(_,j)=>`l12 0 7 ${-v*7} 8 ${v*7} 21 0`).join('');
     return `<text x="36" y="${y+6}">${names[i]}</text><path d="M78 ${y}h252" class="unlit"/>`+
      (visited.includes(i)||reveal?`<path class="lit" opacity="${i===pressure?1:.55}" d="M78 ${y}${wave}"/>`:`<text x="200" y="${y-6}">？</text>`);
   }).join(''))+`<div class="lab-tabs">${names.map((v,i)=>btn('press:'+i,v,pressure===i)).join('')}</div><small>强弱示意 · 非实测波形</small>`;
 }
 function compare(row){
   return `<div class="compare">${['病名','证型或病机','治法'].map((label,i)=>`<div><b>${label}</b>${(shown & (1<<i))||reveal?row[3].map(a=>`<span class="${a[i]===row[3][0][i]&&a[i]===row[3][1][i]?'same':''}">${a[i]}</span>`).join(''):btn('open:'+i,'揭开'+label)}</div>`).join('')}</div>`;
 }
 function scene(row,n){
   if(lab.id==='yinyang')return wheel(n);
   if(lab.id==='zangfu')return water(n);
   if(lab.id==='pulse')return pulse(row);
   if(lab.id==='prevention')return compare(row);
   const pairs=rows.slice(0,n);
   if(lab.id==='layers')return `<div class="levels">${rows.map((r,i)=>`<div style="--i:${i}">${i<n?r[1]:'？'}</div>`).join('')}</div>`;
   const slots=lab.id==='formula'?lab.groups:rows.map(r=>r[0]);
   return `<div class="tiles ${lab.id}">${slots.map((name,i)=>{
     const item=lab.id==='formula'?pairs.find(r=>r[1]===name):pairs[i];
     const value=lab.id==='formula'?item?.[0].split(' ')[0]:item?.[1];
     return `<div class="${value?'known':i===step&&lab.id!=='formula'?'next-slot':''}"><b>${name}</b><span>${value||'？'}</span></div>`;
   }).join('')}</div>`;
 }
 function draw(focus){
   const row=rows[step],n=step+Number(reveal),last=n===rows.length;
   const prompt=({pulse:'脉象'+row[0]+'是哪一种？',prevention:'两例之间有什么关系？',pairs:row[0]+'与哪一腑配对？'})[lab.id]||row[0];
   const choose=lab.groups.map((g,i)=>btn('pick:'+i,g)).join('');
   $('#labBench').innerHTML=`<div class="lab-grid"><div class="lab-art">${scene(row,n)}</div>
     <div class="task-area"><div class="lab-meter">${rows.map((_,i)=>`<i class="${i<n?'filled':''}"></i>`).join('')}<small>${step+1} / ${rows.length}</small></div>
     <h2>${prompt}</h2>
     <div aria-live="polite">${reveal?`<div class="solution"><b>${row[1]}</b><p>${row[2]}</p></div>`:''}</div>
     ${reveal?(last?`<a class="btn" href="#/learn/${lab.lesson||lab.id}">回顾本章</a> ${btn('reset','再练一次')}`:btn('next','下一步 →')):
      `<div class="picks">${lab.id==='yinyang'?'':choose}</div><p class="retry" role="status">${mistake}</p>${btn('show','看答案')}`}
     </div></div>`;
   if(focus)root.querySelector(`[data-lab="${focus}"]`)?.focus({preventScroll:true});
 }
 function project(value){
   projected=value;if(value)assisted=true;
   document.body.classList.toggle('lab-project',value);
   const toggle=$('[data-lab="project"]');
   if(toggle){toggle.textContent=value?'退出投屏':'投屏模式';toggle.setAttribute('aria-pressed',value);window.scrollTo(0,0);}
 }
 root.addEventListener('change',e=>{
   if(e.target.id==='labSelect')location.hash='#/lab/'+e.target.value;
   if(e.target.id==='wheelStart'){start=Number(e.target.value);reset();draw();$('#wheelStart').focus();}
 });
 root.addEventListener('click',e=>{
   const b=e.target.closest('[data-lab]');if(!b)return;
   const [key,val]=b.dataset.lab.split(':'),i=Number(val);
   let focus=b.dataset.lab;
   if(key==='project')return project(!projected);
   if(key==='reset')reset();
   if(key==='tab'){rule=i;reset();}
   if(key==='press'){pressure=i;visited.push(i);}
   if(key==='open'){shown|=1<<i;focus=shown===7?'pick:0':shown===3?'open:2':'open:1';}
   if(key==='next'){
     step++;reveal=false;pressure=0;shown=1;visited=[0];mistake='';focus=lab.id==='pulse'?'press:0':'pick:0';
   }
   if(key==='pick'||key==='show'){
     if(reveal)return;
     if(key==='show')assisted=true;
     else if(lab.groups[i]!==rows[step][1]){

       const hint={
         yinyang:['沿圆周顺时针走一步。','顺时针隔一个。','与克同向，隔一个。','与克反向，逆时针隔一个。'][rule],
         zangfu:['胃肠之后，谁主运化？','接下来要宣发和肃降。','这一支散到各处。','下一站负责分清浊。','找回到上方的箭头。','这一支向下排出。'][step],
         pulse:'比较轻按和重按。三种指力都试一遍。',
         prevention:'先比两例的病名，再比治法。',
         intro:['咳嗽是能观察到的单一表现。','这里给出的是疾病的名称。','脾虚概括了这一阶段的病机。','呕吐只记录一种表现。','这项指一个病名。'][step],
         pairs:['小肠受盛化物。','与肺相表里的腑主传导。','脾升，与它配对的腑主降。','与肝相配的腑贮藏胆汁。','找贮存尿液的腑。','心包配上、中、下三部分合称的腑。'][step],
         qixue:['重点在向前运动。','位置留在脉内，强调约束。','关键词是温度。','外邪从外面来。','这里强调性质发生改变。','留意养分的供给。'][step],
         liuyin:['重而黏，容易缠绵。','部位不定，变化快。','像天冷时东西凝住、收紧。','炎热，趋向上方。','缺少濡润。','有明显的季节限制。'][step],
         sizhen:['听动物发出的声音。','信息来自饲养人。','分辨颜色要用眼睛。','鼻嗅和耳听归为一类。','指下感受与触诊同类。'][step],
         bagang:['先辨位置的深浅。','这次问性质。','这里比较的是力量。','这一对能概括其余六项。'][step],
         layers:['最外层，和护卫肌表有关。','在卫分之后、营分之前。','位于气分和血分之间。','在营分之后。'][step],
         formula:['加强主要作用。','找负责协调的角色。','直接承担主要任务。','在本方中起辅助作用。'][step]
       }[lab.id];
       mistake=hint;
       $('.retry').textContent=mistake;
       return;
     }
     reveal=true;
     const done=step+1===rows.length;
     if(done&&!assisted&&!teacher&&!projected)record(lab.id);
     focus=done?'reset':'next';
   }
   draw(focus);
   if(key==='next'||key==='pick'||key==='show'||key==='reset'){
     const target=matchMedia('(max-width: 720px)').matches&&key==='next'?$('.lab-art'):$('.task-area');
     const r=target.getBoundingClientRect();
     if(r.top<80||r.bottom>innerHeight)target.scrollIntoView({block:'center'});
   }
 });
 window.addEventListener('keydown',e=>{if(projected&&e.key==='Escape')project(false);});
 return {view,index,enter(){document.body.classList.add('in-lab');draw();},leave(keep){
   document.body.classList.remove('in-lab');
   if(!keep&&projected)project(false);
 }};
};
