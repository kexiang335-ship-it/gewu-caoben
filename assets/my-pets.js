// 本地档案只保存在当前站点的 IndexedDB。提问和回答仅存在本页。
(function () {
  'use strict';
  const esc = value => String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const view = () => `<div class="wrap section my-page">
    <div class="my-title"><h1>我的</h1><a href="#/guides/urgent">犬猫现场急救 →</a></div>
    <p class="my-warning">叫不醒且没有正常呼吸，立即<a href="#/guides/urgent/faint">心肺复苏</a>。呼吸困难、抽搐、大出血或疑似中毒，马上联系宠物急诊，别等填完档案。</p>
    <div id="myContent"><p role="status">正在读取本机档案…</p></div>
    <p class="my-privacy">档案只存在当前设备的这个浏览器里，清除站点数据会丢失。同一浏览器的其他使用者也能查看。提问不入库，不会发送给外部服务。</p>
  </div>`;
  let connection, selected;
  const temporary=new Map();
  function database(){
    if(!connection)connection=new Promise((resolve,reject)=>{
      const req=indexedDB.open('gewu-pets',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('pets',{keyPath:'id'});
      req.onerror=()=>reject(req.error);
      req.onblocked=()=>reject(new Error('blocked'));
      req.onsuccess=()=>{
        const db=req.result;
        db.onversionchange=()=>{db.close();connection=null;};
        resolve(db);
      };
    });
    return connection;
  }
  async function query(method,arg){
    const db=await database();
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('pets',['get','getAll'].includes(method)?'readonly':'readwrite');
      const store=tx.objectStore('pets');
      const request=method==='getAll'?store.getAll():store[method](arg);
      tx.oncomplete=()=>resolve(request.result);
      tx.onabort=()=>reject(tx.error);
    });
  }
  const details=[
    ['breed','品种'],['birth','出生年月'],['weight','体重'],['sex','性别'],['fixed','绝育'],
    ['history','病史'],['meds','用药'],['allergy','过敏'],['diet','日常饮食']
  ];
  const caption = p=>[p.species,p.sex&&p.sex!== '不清楚'?p.sex:'',p.weight?p.weight+' 公斤':'',p.breed].filter(Boolean).join(' · ');
  function facts(p){
    return `<dl class="my-facts">${details.filter(([key])=>p[key]).map(([key,title])=>`<div><dt>${title}</dt><dd>${esc(p[key])}${key==='weight'?' 公斤':''}</dd></div>`).join('')}</dl>`;
  }
  const option=(v,label,chosen)=>`<option value="${esc(v)}"${chosen?' selected':''}>${esc(label)}</option>`;
  function editor(p,hasPets=false){
    p=p||{};
    const field=(key,label,hint='',attributes='maxlength="40"')=>`<label>${label}<input name="${key}" value="${esc(p[key])}" placeholder="${esc(hint)}" ${attributes}></label>`;
    const select=(key,label,options)=>`<label>${label}<select name="${key}">${options.map(v=>option(v,v||'不清楚',p[key]===v)).join('')}</select></label>`;
    const long=(key,label,hint)=>`<label>${label}<textarea rows="2" maxlength="300" name="${key}" placeholder="${esc(hint)}">${esc(p[key])}</textarea></label>`;
    const now=new Date();
    const max=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
    return `<form id="myEditor" autocomplete="off">
      <div class="my-formhead"><h2>${p.id?'编辑档案':hasPets?'添加宠物':'第一份宠物档案'}</h2>
        ${hasPets?'<button type="button" data-do="cancel">取消</button>':''}</div>
      <p class="my-note">填好名字和物种，就能在首页选它提问。体重、用药和过敏史能帮助它给出更贴合的提示。</p>
      <fieldset><legend>它叫什么？是猫还是狗？</legend>
        <div class="my-fields">
        ${field('name','名字（必填）','例如，豆包','required maxlength="24"')}
        <label>物种（必选）<select required name="species">${['','猫','犬'].map(x=>option(x,x||'请选择',p.species===x)).join('')}</select></label>
        </div>
      </fieldset>
      <details class="my-info" ${p.id?'open':''}><summary>补充年龄、体重、病史和用药（选填）</summary>
      <fieldset><legend>基本情况</legend><div class="my-fields">
        ${field('breed','什么品种？','混种也可以')}
        ${field('birth','大约什么时候出生？','','type="month" max="'+max+'"')}
        ${field('weight','最近体重多少公斤？','例如 4.5','type="number" step="0.001" min="0.001" max="200" inputmode="decimal"')}
        ${select('sex','性别',['','公','母'])}
        ${select('fixed','是否绝育？',['','已绝育','未绝育'])}
        </div>
      </fieldset>
      <fieldset><legend>平时有哪些情况要留意？</legend>
        <div class="my-fields">
        ${long('history','兽医确诊过哪些疾病？','例如，糖尿病、尿道阻塞史')}
        ${long('meds','目前在用哪些药？','例如，按兽医处方使用胰岛素')}
        ${long('allergy','对什么过敏或不耐受？','食物、药物和以往反应')}
        ${long('diet','平常吃什么？','主粮、零食和近期换粮情况')}
        </div>
      </fieldset>
      </details>
      <div class="my-commands"><button class="my-primary" type="submit">保存档案并提问 →</button>
      ${p.id?'<button class="my-delete" type="button" data-do="remove">删除档案</button>':''}</div>
      <div id="myConfirm" hidden><p>确定删除「${esc(p.name)}」的本机档案？删除后无法恢复。</p>
        <button class="my-delete" type="button" data-do="delete">确认删除</button><button type="button" data-do="keep">保留档案</button></div>
    </form>`;
  }

  const aidLink=(id,title)=>`<a href="#/guides/urgent/${id}">${esc(title)} →</a>`;
  function feedback(p,text,flags){
    const {ids,symptom,hints,onInsulin}=window.assessPet(p,text,flags);
    const cases=ids.map(id=>FIRST_AID.cases.find(c=>c.id===id)).filter(Boolean);
    const first=cases[0];
    const signal=FIELD_NOTES.signals.find(s=>s.id===symptom&&s.species.includes(p.species));
    const summary=p.guest?`<p class="my-context">${p.mismatch?'描述与所选物种可能不符。':''}本次按${p.species}的情况匹配 · 未使用档案</p>`:`<p class="my-context">本次读取了 ${esc(p.name)} 的档案 · ${esc(caption(p))}</p>`;
    let answer;
    if(first){
      const unsafeSugar=first.id==='sugar'&&!onInsulin;
      const actions={
        foam:'先把宠物和可疑物隔开。白沫可能是唾液，也可能是呕吐物。原因不清、反复出现或怀疑误食，马上联系宠物医院。',
        toxin:first.id==='toxin' ? first.clues.slice(0,5).filter(([label])=>{
          const terms=label.match(/木糖醇|口香糖|葡萄|巧克力|可可|洋葱|大蒜|灭鼠/g)||[];
          return terms.some(t=>text.includes(t)) && (!label.startsWith('狗')||p.species!=='猫');
        }).map(([,action])=>action).join('') : '',
        chemical:first.id==='chemical'?first.clues.map(([label,action])=>label+'，'+action).join(' '):'',
        sugar:'如果它清醒、能正常吞咽，可以先给少量平常吃的食物，同时联系兽医。若无法安全吞咽，别往嘴里放东西。',
        urine:'别等下一次排尿。用通风的外出箱立即送医，告诉医院排尿用力、现在能排出多少。'
      };
      const urgentAction=actions[first.id]||first.steps[0];
      const immediate=['faint','choke','seizure','bleed','heat','burn'].includes(first.id);
      answer=`<h3>${esc(first.title)}</h3>
        <p class="my-immediate">${esc(unsafeSugar?'无法仅靠描述确认低血糖，请马上联系兽医。':first.lead)} ${first.jump?aidLink(first.jump,first.jump==='faint'?'心肺复苏':'查看下一步'):''}</p>
        ${!unsafeSugar?`${immediate?`<ol>${first.steps.map(step=>`<li>${esc(step)}</li>`).join('')}</ol>`:`<p>${esc(urgentAction)}</p>`}<p class="my-note">手边可用　${esc(first.tools)}</p>`:''}
        ${first.id==='foam'?`<h4>刚才还有哪种情况？</h4><div class="my-follow">${first.clues.filter(([, ,id])=>p.species!=='犬'||!['medicine','permethrin'].includes(id)).map(([sign,,id])=>aidLink(id,sign)).join('')}</div>`:''}
        <p>${esc(first.avoid)} ${first.next?aidLink(first.next,first.next==='faint'?'心肺复苏':'相关处置'):''}</p>
        <p>${aidLink(first.id,'查看判断、完整步骤和出处')}</p>
        ${cases.length>1?`<div class="my-more"><strong>还要排查</strong>${cases.slice(1,5).map(c=>`<p>${aidLink(c.id,c.menu)} ${esc(c.lead)}</p>`).join('')}</div>`:''}`;
    }else if(signal){
      answer=`<h3>${esc(signal.title)}</h3><p>${esc(signal.alert)}</p>
        <p>${esc(signal.observe)}</p><a href="#/symptoms/${signal.id}${p.species==='猫'?'/cat':p.species==='犬'?'/dog':''}">查看相关表现与出处 →</a>`;
    }else{
      answer=`<h3>目前还不能判断</h3><p>请补充最明显的表现、何时开始、是否清醒、呼吸和排尿是否正常，以及刚才接触过什么。</p>
        <p>没有匹配到条目也不能排除急症。情况突然或正在恶化，立即联系宠物医院。</p><a href="#/symptoms">按表现自查 →</a>`;
    }
    const context=[...hints];
    if(p.history)context.push('已填病史：'+p.history);
    if(p.meds)context.push('正在用药：'+p.meds);
    if(p.allergy)context.push('过敏信息：'+p.allergy);
    if(p.diet&&['appetite','digestion','vomit'].includes(symptom))context.push('日常饮食：'+p.diet);
    return `${summary}${answer}
      ${context.length?`<h4>联系兽医时一并说明</h4><ul>${context.map(line=>`<li>${esc(line)}</li>`).join('')}</ul>`:''}
      <p class="my-note">按描述匹配站内资料，可能遗漏或误判。不能据此确诊、计算药量或排除急症。</p>
      <button data-do="follow" type="button">补充情况 ↑</button>`;
  }
  function assistant(p,pets){
    return `<div class="my-grid">
      <section class="my-profile"><div class="my-formhead"><h2>宠物档案</h2><button data-do="add">＋ 添加宠物</button></div>
        <label>这次问哪一只？
          <select id="mySelect">${pets.map(x=>option(x.id,x.name+' · '+x.species,x.id===p.id)).join('')}</select>
        </label>
        <div class="my-bio"><span class="spot spot-${p.species==='猫'?'cat':'dog'}" aria-hidden="true"></span>
          <div><h3>${esc(p.name)}</h3><span>${esc(caption(p))}</span></div>
          <button data-do="edit">编辑</button></div>
        ${details.some(([k])=>p[k])?`<details class="my-info" ${matchMedia('(min-width:771px)').matches?'open':''}><summary>完整档案</summary>${facts(p)}</details>`:''}
      </section>
      <section class="my-ask"><div class="my-formhead"><h2>宠物助手</h2><span>本地规则版</span></div>
        <form id="myQuestion" autocomplete="off">
          <label>${esc(p.name)} 怎么了？
          <textarea rows="4" maxlength="800" name="question" placeholder="例如，刚咬了一个玩具，突然口吐白沫，还能叫得应，呼吸很费力。"></textarea></label>
          <fieldset><legend>有这些情况请勾选，可多选</legend>
          <div class="my-flags">${[['faint','叫不醒'],['resp','呼吸困难'],['toxin','可能误食']].map(([id,label])=>`<label><input type="checkbox" name="flag" value="${id}">${label}</label>`).join('')}</div></fieldset>
          <button type="submit" class="my-primary">结合档案查看建议 →</button>
        </form>
        <div id="myAnswer" role="region" aria-label="处理建议" tabindex="-1" hidden></div>
      </section></div>`;
  }
  // 首页与档案页复用同一套判断规则和回读流程，临时提问不创建档案。
  function homeBox(pets,p){
    const guest=species=>option('guest-'+species,'未建档 · '+species,p?.id==='guest-'+species);
    return `<form id="myQuestion" class="pet-box" autocomplete="off">
      <div class="box-tools">
        <select id="mySelect" aria-label="选择宠物">
          ${option('',pets.length?'选择宠物或直接问':'选择宠物（可选）',!p)}${pets.map(x=>option(x.id,x.name+' · '+x.species,x.id===p?.id)).join('')}
          ${guest('猫')}${guest('犬')}
        </select>
        <a href="#/my">${pets.length?'管理档案':'＋ 添加宠物'}</a>
      </div>
      <textarea name="question" aria-label="描述宠物的情况" rows="4" maxlength="800" placeholder="它怎么了？例如，刚喝过插着百合花的水，突然口吐白沫，还能正常呼吸。"></textarea>
      <div class="box-bottom"><span>仅在本机处理</span><button type="submit" class="my-primary">查看建议 <span aria-hidden="true">→</span></button></div>
    </form>
    <p class="box-safety"><a href="#/guides/urgent">现场急救 →</a>　呼吸困难、抽搐、疑似中毒，立即联系宠物急诊。</p>
    <div id="myAnswer" role="region" aria-label="处理建议" tabindex="-1" hidden></div>`;
  }

  async function mount(root,front=false){
    let memory=false, pets=[], active, revision=0;
    const element=selector=>root.querySelector(selector);
    const show=html=>{
      revision++;
      root.innerHTML=(memory?'<p class="my-warning">浏览器未能打开本地数据库，本次改用临时档案，刷新后丢失。请勿把它当成已保存的档案。</p>':'')+
        '<div class="my-status" role="status"></div>'+html;
    };
    const status=msg=>{element('.my-status').textContent=msg;};
    async function db(method,arg){
      if(!memory)return query(method,arg);
      if(method==='put')temporary.set(arg.id,arg);
      if(method==='delete')temporary.delete(arg);
      if(method==='getAll')return [...temporary.values()];
      if(method==='get')return temporary.get(arg);
    }
    const focus=el=>{
      if(!root.isConnected||!el)return;
      el.focus({preventScroll:true});
      el.scrollIntoView({block:'nearest',behavior:'instant'});
    };
    const guests=['猫','犬'].map(species=>({id:'guest-'+species,species,guest:true,name:'未建档'}));
    function home(message=''){
      if(front){
        active=[...pets,...guests].find(x=>x.id===selected)||(pets.length===1?pets[0]:null);
        show(homeBox(pets,active));
        status(message);
        return;
      }
      active=pets.find(x=>x.id===selected)||pets[0];
      selected=active?.id;
      show(active?assistant(active,pets):editor());
      status(message);
    }
    async function reload(message=''){
      pets=(await db('getAll')).sort((a,b)=>b.updated-a.updated);
      home(message);
    }
    try{await reload();}
    catch{memory=true;await reload();}
    root.addEventListener('invalid',e=>{const d=e.target.closest('details');if(d)d.open=true;},true);
    root.addEventListener('change',e=>{
      if(e.target.id!=='mySelect')return;
      e.target.setCustomValidity('');
      selected=e.target.value;
      if(front){
        active=[...pets,...guests].find(x=>x.id===selected);
        revision++;
        element('#myAnswer').hidden=true;
        return;
      }
      home();
      element('#mySelect').focus({preventScroll:true});
    });
    root.addEventListener('input',e=>{
      e.target.setCustomValidity?.('');
      if(e.target.name==='flag')element('[name=question]').setCustomValidity('');
      if(e.target.closest('#myQuestion')){
        revision++;
        element('#myAnswer').hidden=true;
      }
    });
    root.addEventListener('click',async e=>{
      const action=e.target.closest('[data-do]')?.dataset.do;
      if(!action)return;
      if(action==='edit'||action==='add'){
        if(action==='add')active=null;
        show(editor(active,true));
        focus(element('[name=name]'));
      }else if(action==='cancel'){
        home();focus(element('#mySelect'));
      }else if(action==='remove'){
        element('#myConfirm').hidden=false;focus(element('[data-do=keep]'));
      }else if(action==='keep'){
        element('#myConfirm').hidden=true;focus(element('[data-do=remove]'));
      }else if(action==='delete'){
        try{
          await db('delete',active.id);
          await reload('已删除这份档案。');
          root.scrollIntoView({block:'start',behavior:'instant'});
        }catch{status('未能删除，请稍后重试。');}
      }else if(action==='follow')focus(element('[name=question]'));
    });
    root.addEventListener('submit',async e=>{
      e.preventDefault();
      const form=e.target;
      const values=new FormData(form);
      const token=++revision;
      if(form.id==='myEditor'){
        const profile=Object.fromEntries([...values].map(([k,v])=>[k,v.trim()]));
        if(!profile.name){
          const name=form.elements.namedItem('name');
          name.setCustomValidity('请填写名字');name.reportValidity();return;
        }
        profile.id=active?.id||Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
        profile.updated=Date.now();
        e.submitter?.setAttribute('disabled','');
        try{
          await db('put',profile);
          selected=profile.id;
          await reload(memory?'已添加临时档案。':'档案已保存在本机。');
          element('.my-ask').scrollIntoView({block:'nearest',behavior:'instant'});
        }catch{
          e.submitter?.removeAttribute('disabled');
          status('未能写入本机，请检查浏览器存储权限或剩余空间。');
        }
        return;
      }
      const question=values.get('question').trim();
      const flags=values.getAll('flag');
      if(!question&&!flags.length){
        const field=form.elements.namedItem('question');
        field.setCustomValidity('请先描述宠物的情况');field.reportValidity();return;
      }
      const out=element('#myAnswer');
      try{
        const implied=/猫/.test(question)&&!/[狗犬]/.test(question)?'猫':/[狗犬]/.test(question)&&!question.includes('猫')?'犬':'';
        // 未选档案时也可以直接提问；描述明确指向另一物种时，避免套用错误档案。
        const mismatch=active && ((active.species==='犬'&&/^(我家|我的)?(小猫|猫咪|猫猫|猫)(?!粮|用|砂)/.test(question)) ||
          (active.species==='猫'&&/^(我家|我的)?(小狗|狗狗|狗|犬)(?!粮|用)/.test(question)));
        const profile=mismatch?{guest:true,species:active.species==='猫'?'犬':'猫',mismatch:true}:active||{guest:true,species:implied||'犬猫'};
        const p=profile.guest?profile:await db('get',profile.id);
        if(token!==revision||!root.isConnected)return;
        if(!p||p.updated!==profile.updated){
          await reload('这份档案已在其他页面变化，请重新选择后再提问。');return;
        }
        out.innerHTML=feedback(p,question,flags);
        out.hidden=false;
        out.focus({preventScroll:true});
        out.scrollIntoView({block:'start',behavior:'instant'});
      }catch{
        out.textContent='暂时无法读取本机档案。急症请直接联系宠物急诊。';
        out.hidden=false;
      }
    });
  }
  window.MyPets={view,mount};
})();
