/* 互动课堂。图形按状态重绘，作答独立于试卷和掌握度。 */
window.createClassLabs = function (data, lessons, record) {
  'use strict';
  const {items, sources, herbs} = data;
  const mount = document.getElementById('courseMain');
  const list = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  const btn = (key,label,active) => `<button type="button" data-lab="${key}"${active==null?'':` aria-pressed="${active}"`}>${label}</button>`;
  const svg = (label,contents) => `<svg role="img" aria-label="${label}" viewBox="0 0 420 296">${contents}</svg>`;
  const num = n => +n.toFixed(3);
  const options = (values,chosen) => values.map((v,i)=>`<option value="${i}" ${i===chosen?'selected':''}>${v}</option>`).join('');
  const range = (key,label,min,max,unit='',step=1) => `<label class="lab-range">${label}<output for="lab-${key}" data-value="${key}">${s[key]}${unit}</output>
    <input id="lab-${key}" type="range" min="${min}" max="${max}" step="${step}" value="${s[key]}" data-unit="${unit}" data-slider="${key}"></label>`;
  const tabs = (key,labels) => `<div class="lab-tabs">${labels.map((v,i)=>btn(key+':'+i,v,s[key]===i)).join('')}</div>`;
  let lab, s, teacher, projected=false;
  const initial = () => ({sample:0,face:0,zoom:0,mass:100,moisture:70,loss:50,front:60,ruler:20,batch:0,
    left:180,spill:30,shared:0,start:0,rule:0,path:[0],chosen:[],seen:[],answer:'',checked:false,reveal:false});
  const index = (done={}) => `<section class="panel lab-index"><div class="panel-head"><h2>互动实验</h2><a class="text-link" href="#/lab">进入实验台 →</a></div>
    <nav aria-label="互动实验目录">${items.map((x,i)=>`<a href="#/lab/${x.id}"><small>${i<3?'中药':'第 '+(i-2)+' 课'}</small>${x.title}<span>${done[x.id]?'已练习':'→'}</span></a>`).join('')}</nav></section>`;
  function view(id,mode){
    lab=items.find(x=>x.id===id)||items[0];
    s=initial(); teacher=mode;
    const lesson=lessons.find(l=>l.id===(lab.lesson||lab.id));
    const next=items[(items.indexOf(lab)+1)%items.length];
    const refs=(lab.refs||[]).map(k=>`<a target="_blank" rel="noopener noreferrer" href="${sources[k][1]}">${sources[k][0]} ↗</a>`).join('');
    return `<article class="lab" data-experiment="${lab.id}">
      <div class="lab-bar"><a href="#/${teacher?'teacher':'overview'}">← ${teacher?'教师工作台':'学习总览'}</a>
        <select aria-label="切换实验" id="labPicker"><optgroup label="中药实验">${options(items.slice(0,3).map(x=>x.title),items.indexOf(lab))}</optgroup>
        <optgroup label="随课推演">${items.slice(3).map((x,i)=>`<option value="${i+3}" ${x===lab?'selected':''}>第 ${i+1} 课 · ${x.title}</option>`).join('')}</optgroup></select>
        ${btn('project',projected?'退出投屏':'投屏模式',projected)}</div>
      <div class="lab-sheet">
        <header><h1>${lab.title}</h1>${btn('reset','重置')}</header><p class="lab-prompt">${lab.prompt}</p>
        <div id="labBench"></div>
        <div id="labFeedback" role="status"></div>
        ${lab.note?`<p class="lab-note">${lab.note}</p>`:''}
      </div>
      <div class="lab-foot"><a href="#/learn/${lesson.id}">课文 · ${lesson.title}</a><a href="#/lab/${next.id}">下一项 · ${next.title} →</a></div>
      ${teacher?`<details class="lab-ref"><summary>教师提问</summary><p>${lab.guide}</p></details>`:''}
      <details class="lab-ref"><summary>教材与出处</summary><p>${lesson.source}。本站改编的教学练习，${lab.id==='sizhen'?'问诊交互参考南京中医药大学的人医教学流程，犬病例为虚构。':'插图与练习数据由本站制作。'}</p>${refs}</details>
    </article>`;
  }
  function specimen(){
    const i=s.sample, face=s.face;
    const peel='M200 162C146 151 78 131 52 166Q48 183 61 205L75 222Q83 238 107 242C154 251 186 196 211 180C232 202 250 266 310 239Q355 221 365 161C336 126 266 153 222 163C254 126 298 80 262 43Q232 21 216 33L186 31Q156 47 155 79Q156 116 200 162Z';
    const root='M64 119Q79 94 168 99Q222 108 335 89Q370 123 340 187Q291 180 215 199Q153 209 63 193Q44 156 64 119Z';
    const disk='M204 38Q280 33 310 105Q336 172 285 222Q227 275 158 240Q84 210 103 122Q121 43 204 38Z';
    const shape=i===0?peel:face?disk:root;
    const tint=[['#efab4a','#9d4219'],['#ae633b','#5b301c'],['#f3e5c3','#c6a76a']][i];
    const colors=face?[['#fff3cf','#e6c487'],['#f9e8ad','#d6a453'],['#fffef3','#e7dfc9']][i]:tint;
    const seed=n=>((n*3917+8237)%10007)/10007;
    let detail;
    if(!i && !face) detail=list(960,n=>`<circle cx="${44+326*seed(n)}" cy="${28+225*seed(n*n+31)}" r="${.9+seed(5*n)*1.8}" fill="#8e3c16" stroke="#ffca70" stroke-width=".7" opacity=".72"/>`);
    else if(!i) detail=list(14,n=>`<path transform="rotate(${n*26} 210 169)" d="M210 169q-8 -52 9 -78l-4 -72M215 91l-22 -41m17 73 34 -38" stroke="#fffae5" stroke-width="${2+n%3}" fill="none"/>`);
    else if(!face) detail=list(38,n=>`<path d="M46 ${102+n*2.7} q68 -16 141 -3t174 -14" stroke="${n%3?tint[1]:tint[0]}" stroke-width="${.5+seed(n)*2}" stroke-dasharray="${10+seed(n)*106} ${12+n%6}" fill="none" opacity=".67"/>`)+list(26,n=>`<ellipse cx="${66+270*seed(n)}" cy="${105+85*seed(n*n)}" rx="4" ry="1.4" fill="#805023" opacity=".48"/>`);
    else if(i===1) detail=`<circle cx="210" cy="145" r="81" fill="#f4d883" stroke="#a27033" stroke-width="3"/>`+list(105,n=>`<path transform="rotate(${n*3.43} 210 145)" d="M210 ${127+seed(n)*17}l${n%5-2} -${48+seed(n*n)*48}" stroke="#a8672d" opacity=".56" stroke-width="${.5+seed(n)*1.6}"/>`);
    else detail=list(720,n=>`<circle cx="${94+235*seed(n)}" cy="${38+213*seed(n*n+23)}" r="${.6+seed(n)*1.6}" fill="${n%2?'#c5b491':'#fff'}" opacity=".42"/>`);
    return svg('标本'+('甲乙丙'[i])+' · '+herbs[i].faces[face],`
      <defs><linearGradient id="herbTone" x2="25%" y2="100%"><stop stop-color="${colors[0]}"/><stop offset="1" stop-color="${colors[1]}"/></linearGradient><clipPath id="herbBound"><path d="${shape}"/></clipPath></defs>
      <g transform="translate(210 145) scale(${s.zoom?1.85:1}) rotate(${!face&&i?-16:0}) translate(-210 -145)">
      <path d="${shape}" transform="translate(1 6)" fill="${tint[1]}" opacity=".65"/>
      <path d="${shape}" fill="url(#herbTone)" stroke="${tint[1]}" stroke-width="${i===1&&face?8:2}"/>
      <g clip-path="url(#herbBound)">${detail}
      ${!i?`<path d="M71 197Q119 222 210 170Q290 222 342 180M209 170Q177 70 210 50" stroke="${face?'#b79758':'#824521'}" stroke-width="7" opacity=".23" fill="none"/><circle cx="211" cy="171" r="9" fill="#8f673e"/>`:''}</g></g>`);
  }

  function dryValues(){
    const solid=s.mass*(100-s.moisture)/100, water=s.mass-solid, removed=water*s.loss/100;
    return {solid,water,removed,left:s.mass-removed};
  }
  function weighing(){
    const {solid,water,removed}=dryValues();
    return svg('干燥前后水分和干物质质量对照',`
      <g font-size="17"><rect x="84" y="22" width="15" height="15" fill="#6b9ea2"/><text x="108" y="36">水分</text>
      <rect x="232" y="22" width="15" height="15" fill="#c28a47"/><text x="257" y="36">干物质</text></g>
      ${[water,water-removed].map((w,i)=>{
        const h=155/s.mass;
        return `<g transform="translate(${79+i*162} 0)" text-anchor="middle">
        <rect y="68" width="100" height="155" fill="#fefbf0" stroke="#c7c7b3"/>
        <rect y="${223-solid*h}" width="100" height="${solid*h}" fill="#c28a47"/>
        <rect y="${223-(solid+w)*h}" width="100" height="${w*h}" fill="#6b9ea2"/>
        <path d="M-10 230h120" stroke="#436256" stroke-width="3"/>
        <text x="50" y="260" font-size="19">${i?'剩余样品':'初始样品'}</text></g>`;
      }).join('')}`)+`<div class="lab-readout">干物质 ${num(solid)} g　已失水 ${num(removed)} g</div>`;
  }

  function plate(){
    const f=s.front, factor=s.batch ? .65 : .4;
    const dot=(x,h,color)=>`<ellipse cx="${x}" cy="${246-f*h*2.6}" rx="11" ry="6" fill="${color}" opacity=".9"/>`;
    return svg('模拟薄层板，左道为对照，右道为供试样品',`
      <rect x="91" y="18" width="250" height="246" fill="#fffcf4" stroke="#b3bcab"/>
      <rect x="92" y="${246-f*2.6}" width="248" height="${f*2.6}" fill="#dce9dc"/>
      ${list(17,i=>`<path d="M${i%2?82:77} ${246-i*13}H91" stroke="#63756d"/>${i%2?'':`<text x="68" y="${252-i*13}" text-anchor="end">${i*5}</text>`}`)}
      <text x="31" y="25">mm</text><path d="M91 246H341" stroke="#455e54"/>
      <path d="M91 ${246-f*2.6}H341" stroke="#2d7157" stroke-dasharray="5 3" stroke-width="2"/>
      <text x="350" y="${252-f*2.6}">前沿</text><text x="350" y="252">原点</text>
      ${dot(157,.4,'#774f86')}${dot(274,factor,'#774f86')}${dot(274,.2,'#ba7737')}
      <path d="M91 ${246-s.ruler*2.6}H341" stroke="#a54126" stroke-width="2"/>
      <circle cx="330" cy="${246-s.ruler*2.6}" r="7" fill="#a54126" stroke="#fff" stroke-width="2"/>
      <text x="157" y="287" text-anchor="middle">对照</text><text x="274" y="287" text-anchor="middle">供试</text>`)+
      `<div class="lab-readout">标尺 ${s.ruler} mm ÷ 前沿 ${f} mm ＝ ${(s.ruler/f).toFixed(3)}</div>`;
  }

  const elements='木火土金水';
  function cycle(){
    const pts=Array.from(elements,(_,i)=>[210+123*Math.sin(i*2*Math.PI/5),153-119*Math.cos(i*2*Math.PI/5)]);
    const lines=s.path.slice(1).map((to,i)=>{
      const [x,y]=pts[s.path[i]],[u,v]=pts[to],d=Math.hypot(u-x,v-y);
      return `<path d="M${x} ${y}L${u-(u-x)*36/d} ${v-(v-y)*36/d}" fill="none" stroke="currentColor" stroke-width="3" marker-end="url(#flow)"/>`;
    }).join('');
    return `<div class="lab-wheel ${s.rule?'restrict':''}">${svg('已走路径：'+s.path.map(x=>elements[x]).join('至'),`<defs><marker id="flow" orient="auto" markerWidth="6" markerHeight="6" refX="5" refY="3"><path d="M0 0 6 3 0 6z" fill="currentColor"/></marker></defs>${lines}`)}
      ${pts.map(([x,y],i)=>`<button type="button" data-lab="node:${i}" aria-pressed="${s.path.at(-1)===i}" style="left:${x/4.2}%;top:${y/2.96}%">${elements[i]}</button>`).join('')}</div>
      <div class="lab-readout">${s.path.map(x=>elements[x]).join(s.rule?' 克 ':' 生 ')}</div>`;
  }
  function cups(){
    return svg('水碗记录，起始 500 毫升',`<g text-anchor="middle">
      ${[500,s.left,s.spill].map((v,i)=>`<g transform="translate(${30+i*133} 0)">
        <rect y="51" width="92" height="166" fill="#fffff6" stroke="#abbcaf"/>
        <rect y="${217-v*.32}" width="92" height="${v*.32}" fill="#679da1"/>
        ${list(5,j=>`<path d="M0 ${57+j*32}h18" stroke="#305147"/>`)}
        <text x="46" y="37" font-size="20">${v} mL</text>
        <text x="46" y="250" font-size="19">${['初始','余量','洒出'][i]}</text></g>`).join('')}</g>`)+
      `<div class="lab-readout">水位差 ${500-s.left} mL · ${s.shared?'两只犬共用':'单犬使用'}</div>`;
  }

  const files=[
    ['望','现场观察','犬起身后走到门边，转头看向饲主。'],
    ['闻','现场听辨','观察期间未听到咳嗽。气味未记录。'],
    ['问','饲主访谈','这两天晚餐有剩，昨晚听到两次疑似咳嗽声。'],
    ['切','查阅触诊栏','没有触诊记录。']
  ];
  const claims=['原料表列有山药','适合所有犬猫','批次编号 GW-03','保证预防肠胃疾病','可替代处方药'];
  function visual(){
    switch(lab.id){
      case 'herbs':return specimen()+`<div class="lab-readout">${herbs[s.sample].faces[s.face]}</div>`;
      case 'dry':return weighing();
      case 'tlc':return plate();
      case 'qixue':return cups();
      case 'yinyang':return cycle();
      case 'sizhen':return `<div class="case-notes"><h2>犬 · 观察记录</h2>${files.map(([x,,line],i)=>`<div><b>${x}</b>${s.seen.includes(i)?line:'—'}</div>`).join('')}</div>`;
      case 'safety':return `<div class="mock-label"><h2>草本配方 · 样签</h2>${claims.map((v,i)=>btn('mark:'+i,v,s.chosen.includes(i))).join('')}</div>`;
    }
  }
  function question(){
    switch(lab.id){
      case 'herbs': return ['标本名称',['甘草','毛山药','陈皮'],[2,0,1][s.sample]];
      case 'sizhen':return ['哪一句能写入闻诊栏？',['夜间咳嗽两次','现场未听到咳嗽','未查，听诊正常'],1];
      case 'qixue':return ['这只犬从碗里喝了多少？',[500-s.left+' mL（水位差）',500-s.left-s.spill+' mL（扣除洒水）','无法单独估算'],s.shared?2:1];
    }
  }
  function controls(){
    switch(lab.id){
      case 'herbs':return tabs('sample',['标本甲','标本乙','标本丙'])+tabs('face',['外表面',s.sample?'断面':'内表面'])+btn('zoom',s.zoom?'恢复全图':'放大纹理',!!s.zoom);
      case 'dry':return range('mass','初始质量',50,250,' g',10)+range('moisture','初始含水率',30,80,'%',5)+range('loss','移去的水占初始水量',0,100,'%')+btn('play','播放失水过程');
      case 'tlc':return tabs('batch',['样品 A','样品 B'])+range('front','前沿距离',20,80,' mm',2)+range('ruler','红色标尺',0,s.front,' mm',.1)+btn('play','播放展开过程');
      case 'qixue':return tabs('shared',['单犬','两犬共用'])+range('left','碗中余量',50,350,' mL',10)+range('spill','洒出',10,150,' mL',10);
      case 'yinyang':return `<label>起点 <select id="labStart">${options([...elements],s.start)}</select></label>`+tabs('rule',['相生','相克'])+`<p>已连 ${s.path.length-1} / 5 条</p>`+btn('undo','撤回一步');
      case 'sizhen':return `<div class="case-tools">${files.map(([,label],i)=>btn('open:'+i,label,s.seen.includes(i))).join('')}</div>`;
      case 'safety':return `<p>已圈出 ${s.chosen.length} / 3 处</p><p>分别核对配料事实、适用范围与疗效承诺。</p>`;
    }
  }
  function challenge(){
    const q=question();
    if(q)return `<fieldset class="lab-choice"><legend>${q[0]}</legend>${q[1].map((v,i)=>`<label><input name="labChoice" type="radio" value="${i}" ${s.answer===String(i)?'checked':''}> ${v}</label>`).join('')}</fieldset>`;
    if(lab.id==='dry'||lab.id==='tlc')return `<label class="lab-number">${lab.id==='dry'?'剩余质量（g）':'紫斑比移值 Rf'}<input id="labNumber" type="number" inputmode="decimal" min="0" step="any" placeholder="填写数值"></label>`;
    return '';
  }
  function sorting(){
    return `<div class="lab-sort">${lab.rows.map(([phrase],i)=>`<label>${phrase}<select data-row="${i}"><option value="">选择归类</option>${options(lab.groups,s.chosen[i])}</select></label>`).join('')}</div>`;
  }
  function draw(focus){
    const bench=document.getElementById('labBench');
    if(!bench)return;
    const content=lab.rows?sorting():`<div class="lab-grid"><div id="labVisual">${visual()}</div>
      <div class="lab-controls">${controls()}${challenge()}</div></div>`;
    bench.innerHTML=content+`<div class="lab-actions">${lab.id==='yinyang'?'':btn('check','核对答案')}${btn('reveal',s.reveal?'收起解析':'展示解析',s.reveal)}</div>`;
    feedback();
    if(focus)bench.querySelector(`[data-lab="${focus}"]`)?.focus({preventScroll:true});
  }
  function result(){
    if(lab.rows){
      const missing=lab.rows.some((_,i)=>s.chosen[i]==null);
      const errors=lab.rows.filter(([,k],i)=>s.chosen[i]!==k);
      const explain=lab.rows.map(([name,i,reason])=>`<li>${name} → ${lab.groups[i]}。 ${reason}</li>`).join('');
      return [!errors.length,`<ul>${explain}</ul>`,missing?'请为每行选择一栏。':`还有 ${errors.length} 项需复核。`];
    }
    if(lab.id==='yinyang'){
      const path=Array.from({length:6},(_,i)=>elements[(s.start+i*(s.rule+1))%5]).join(s.rule?' 克 ':' 生 ');
      return [s.path.length===6,path,'方向不符。按木、火、土、金、水排列，相生顺推一位，相克隔一位。'];
    }
    if(lab.id==='safety')return [s.chosen.length===3&&[1,3,4].every(x=>s.chosen.includes(x)),
      '“适合所有犬猫”缺少适用范围。“保证预防肠胃疾病”和“可替代处方药”都超出普通宠物食品的用途。原料和批次可另查记录。',
      '再检查适用范围与两条医疗承诺。'];
    if(lab.id==='dry'){
      const {solid,removed,left}=dryValues();
      return [s.answer!==''&&Math.abs(Number(s.answer)-left)<.005,
        `初始水量 ${num(s.mass-solid)} g，移去 ${num(removed)} g。剩余质量 = ${s.mass} − ${num(removed)} = ${num(left)} g。干物质仍是 ${num(solid)} g。`,
        '初始质量减去移走的水。注意失水比例的分母是初始水量。'];
    }
    if(lab.id==='tlc'){
      const rf=s.batch ? .65 : .4, pos=num(s.front*rf);
      return [s.ruler===pos&&Number(s.answer)===rf,
        `从原点量到紫斑中心为 ${pos} mm。Rf = ${pos} ÷ ${s.front} = ${rf}。供试紫斑${s.batch?'高于':'与'}对照紫斑${s.batch?'':'同高'}。`,
        s.ruler!==pos?'移动红色标尺，对准右侧紫斑中心。':'比移值是两段距离之比，不带单位。'];
    }
    const q=question(),h=herbs[s.sample];
    if(lab.id==='sizhen'&&s.seen.length<4&&!s.reveal)return [false,'','先调阅四栏资料，留意未查项。'];
    const why={
      herbs:h.name+' · '+h.part+'。'+h.faces.join(''),
      qixue:`500 − ${s.left} − ${s.spill} = ${500-s.left-s.spill} mL。${s.shared?'这是两只犬的合计量，不能直接平分。':'按题设估算，洒出的部分不计入饮水。'}`,
      sizhen:'现场未听到咳嗽，记入闻诊。夜间的声音由饲主转述，记入问诊。没有触诊记录不能写成“正常”。'
    };
    return [s.answer===String(q[2]),why[lab.id],s.answer===''?'请选择一项。':({herbs:'换一面观察，核对纹理与颜色。',sizhen:'区分饲主转述和现场听到的声音。',qixue:'核对洒水量，以及水碗是否共用。'})[lab.id]];
  }
  function feedback(){
    const out=document.getElementById('labFeedback');
    if(!s.checked&&!s.reveal){out.replaceChildren();return;}
    const [ok,why,hint]=result();
    out.dataset.kind=s.reveal||ok?'answer':'hint';
    out.innerHTML=`<strong>${s.reveal?'解析':ok?'核对正确':'再试一次'}</strong>${s.reveal||ok?why:hint}`;
    if(!teacher && !projected && !s.reveal && s.checked && ok)record(lab.id);
  }
  function clearAnswer(){
    s.checked=false;s.reveal=false;s.answer='';
  }
  function project(value){
    projected=value;
    document.body.classList.toggle('lab-project',value);
    const toggle=mount.querySelector('[data-lab="project"]');
    if(toggle){
      toggle.textContent=value?'退出投屏':'投屏模式';
      toggle.setAttribute('aria-pressed',String(value));
      toggle.focus({preventScroll:true});
      window.scrollTo(0,0);
    }
  }
  let frame=0, paused=false;
  function stopDemo(pause=false){
    cancelAnimationFrame(frame);
    frame=0;
    paused=pause;
    const play=mount.querySelector('[data-lab="play"]');
    if(play)play.textContent=pause?'继续播放':lab.id==='dry'?'播放失水过程':'播放展开过程';
  }
  function toggleDemo(play){
    if(frame){stopDemo(true);return;}
    const slider=document.getElementById(lab.id==='dry'?'lab-loss':'lab-front');
    const start=paused?+slider.value:+slider.min, max=+slider.max;
    const t0=performance.now();
    play.textContent='暂停';
    // 播放速度只用于课堂演示，纵坐标与物料量由各自的模型计算。
    function tick(now){
      if(!slider.isConnected)return;
      const value=Math.min(max,start+Math.floor(Math.max(0,now-t0)/80)*Number(slider.step));
      if(+slider.value!==value){
        slider.value=value;
        slider.dispatchEvent(new Event('input',{bubbles:true}));
      }
      if(value>=max)stopDemo();
      else frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  function leave(keepProjection){
    stopDemo();
    if(projected&&!keepProjection)project(false);
    document.body.classList.remove('in-lab');
  }
  function enter(){
    document.body.classList.add('in-lab');
    draw();
  }
  document.addEventListener('keydown',e=>{if(projected&&e.key==='Escape')project(false)});
  mount.addEventListener('click',e=>{
    const target=e.target.closest('[data-lab]');
    if(!target)return;
    const key=target.dataset.lab,[op,val]=key.split(':'),i=Number(val);
    if(op==='project'){project(!projected);return;}
    if(op==='play'){toggleDemo(target);return;}
    stopDemo();
    if(op==='check'){s.checked=true;s.reveal=false;}
    else if(op==='reveal'){s.reveal=!s.reveal;s.checked=false;}
    else if(op==='reset'){s=initial();}
    else if(op==='node'){
      if(s.path.length===6)return;
      s.reveal=false;
      if((s.path.at(-1)+1+s.rule)%5===i){s.path.push(i);s.checked=s.path.length===6;}
      else s.checked=true;
    } else if(op==='undo'){clearAnswer();if(s.path.length>1)s.path.pop();}
    else if(op==='mark'){
      clearAnswer();
      s.chosen=s.chosen.includes(i)?s.chosen.filter(x=>x!==i):[...s.chosen,i];
    } else if(op==='open'){
      clearAnswer();
      if(!s.seen.includes(i))s.seen.push(i);
    } else if(op==='zoom'){s.zoom=1-s.zoom;}
    else if(op==='face'){s.face=i;}
    else {
      clearAnswer();s[op]=i;
      if(op==='sample'){s.face=0;s.zoom=0;}
      if(op==='rule')s.path=[s.start];
    }
    const typed=document.getElementById('labNumber')?.value;
    draw(key);
    if((op==='check'||s.reveal||s.checked)&&document.getElementById('labFeedback').getBoundingClientRect().bottom>innerHeight)document.getElementById('labFeedback').scrollIntoView({block:'nearest'});
    if(typed && (op==='check'||op==='reveal'))document.getElementById('labNumber').value=typed;
  });
  // 红线使用薄层板的坐标系，缩放与滚动均不改变读数。
  function moveRuler(e){
    const plate=mount.querySelector('#labVisual svg');
    const input=document.getElementById('lab-ruler');
    if(!plate||!input)return;
    const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(plate.getScreenCTM().inverse());
    const mm=(246-point.y)/2.6;
    const center=s.front*(s.batch ? .65 : .4);
    input.value=Math.abs(mm-center)<1.2?num(center):mm;
    input.dispatchEvent(new Event('input',{bubbles:true}));
  }
  mount.addEventListener('pointerdown',e=>{
    const area=e.target.closest('#labVisual');
    if(!area||lab.id!=='tlc'||!e.isPrimary||e.button!==0)return;
    stopDemo();
    area.setPointerCapture(e.pointerId);
    moveRuler(e);
  });
  mount.addEventListener('pointermove',e=>{
    if(e.target.id==='labVisual'&&e.target.hasPointerCapture(e.pointerId))moveRuler(e);
  });
  mount.addEventListener('input',e=>{
    const el=e.target;
    if(!el.closest('.lab'))return;
    if(e.isTrusted)stopDemo();
    if(el.dataset.slider){
      const k=el.dataset.slider;s[k]=+el.value;
      el.previousElementSibling.textContent=el.value+el.dataset.unit;
      if(k==='front'){
        const ruler=document.getElementById('lab-ruler');
        ruler.max=s.front;s.ruler=+ruler.value;ruler.previousElementSibling.textContent=s.ruler+' mm';
      }
      document.getElementById('labVisual').innerHTML=visual();
      clearAnswer();
      const number=document.getElementById('labNumber');
      if(number)number.value='';
      const choices=mount.querySelector('.lab-choice');
      if(choices)choices.outerHTML=challenge();
    } else if(el.id==='labNumber'||el.name==='labChoice'){
      clearAnswer();s.answer=el.value;
    } else if(el.hasAttribute('data-row')){
      clearAnswer();s.chosen[+el.dataset.row]=el.value===''?null:+el.value;
    } else return;
    mount.querySelector('[data-lab="reveal"]').textContent='展示解析';
    mount.querySelector('[data-lab="reveal"]').setAttribute('aria-pressed','false');
    feedback();
  });
  mount.addEventListener('change',e=>{
    if(e.target.id==='labPicker')location.hash='#/lab/'+items[+e.target.value].id;
    if(e.target.id==='labStart'){
      s.start=+e.target.value;s.path=[s.start];clearAnswer();draw();
      document.getElementById('labStart').focus({preventScroll:true});
    }
  });
  return {index,view,enter,leave};
};

