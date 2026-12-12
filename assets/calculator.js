/* 每行使用同一 CDC 条目。不从其他版本填补缺值。 */
window.createFoodCalculator = function ({items, official, sourceLinks, tools, esc}) {
  const blank = (food = items[0]) => ({food, grams:''});
  let rows = [blank()];
  const measures = [['kj','能量','kJ'],['protein','蛋白质','g'],['fat','脂肪','g'],['calcium','钙','mg'],['phosphorus','磷','mg']];
  const value = x => x == null ? '未提供' : x > 0 && x < .01 ? '<0.01' : String(+x.toFixed(2));
  const valid = r => /^\d{1,7}(?:\.\d{1,2})?$/.test(r.grams) && +r.grams > 0;
  const option = (n,r) => `<option value="${n.code}" ${n===r.food?'selected':''}>${esc(n.label)}</option>`;
  function line(r,i) {
    return `<div class="calc-line" data-line="${i}">
      <div><select aria-label="食材 ${i+1}">${[...new Set(items.map(n=>n.group))].map(g=>`<optgroup label="${esc(g)}">${items.filter(n=>n.group===g).map(n=>option(n,r)).join('')}</optgroup>`).join('')}</select>
      <a class="origin" target="_blank" rel="noopener noreferrer" href="${official(r.food)}">中国疾控 · ${esc(r.food.official)} ↗</a></div>
      <div class="weigh"><input aria-label="可食部克数 ${i+1}" type="text" inputmode="decimal" placeholder="克数" autocomplete="off" value="${esc(r.grams)}"><span>g</span><small></small></div>
      <button class="icon-btn" type="button" data-remove aria-label="移除第 ${i+1} 行">×</button>
      <span class="print-line">${esc(r.food.label)}</span></div>`;
  }
  function view(seed) {
    const n = items.find(n=>n.id===seed || n.alias===seed);
    if (n && !rows.some(r=>r.food===n)) {
      if (rows.length===1 && !rows[0].grams) rows=[blank(n)];
      else rows.push(blank(n));
    }
    return `<div class="wrap section calc">
      <div class="mast"><h1>食材计算器</h1><span class="spot spot-scale" aria-hidden="true"></span></div>
      <div class="calc-grid">
        <section class="weigh-in">
          <div class="row-title"><h2>食材与可食重量</h2><button class="plain" type="button" data-clear>清空</button></div>
          <p>去掉骨头等不可食部分再称重。生、熟和干、鲜的重量别混用。</p>
          <div id="ingredients"></div>
          <button class="add-line" type="button" data-add>＋ 加一项食材</button>
        </section>
        <section class="sum-sheet">
          <h2>合计</h2><div id="sums" aria-live="polite"></div>
          <p class="advice">这些数值只表示食材成分。实际添加或替换前，请把清单交给执业兽医或兽医营养专业人员评估。资料问题可向格物草本网官方咨询。</p>
          ${tools('复制清单')}
        </section>
      </div>
      <div class="calc-method">
        <details><summary>计算公式与数据来源</summary>
          <p>单项含量 = 每 100 g 可食部的含量 × 实称克数 ÷ 100。各项相加后再保留两位小数。能量以原表的 kJ 相加，再除以 4.184 换算为 kcal。</p>
          <p>只要一种食材缺少某项数值，这一项就不计算合计。食部比例不再重复乘入。数据仅供非商业查阅。</p>
          <p>本页只收录能核对到官网原条目的食材。<a href="#/nutrition">对照知识库版本</a></p>
          ${sourceLinks(['cdc','bones','home-diet'])}</details>
      </div></div>`;
  }
  function calculate() {
    if (!rows.every(valid)) return null;
    const grams = rows.reduce((sum,r)=>sum+Number(r.grams),0);
    const totals = measures.map(([key,name,unit])=>{
      const total = rows.some(r=>r.food[key]==null) ? null :
        rows.reduce((sum,r)=>sum+r.food[key]*Number(r.grams)/100,0);
      return {name,unit,total};
    });
    return {grams,totals,kcal:totals[0].total/4.184};
  }
  function copy() {
    const sum = calculate();
    if (!sum) return '';
    return ['食材核对清单（实称可食部）',...rows.map(r=>r.food.official+' '+r.grams+' g  '+official(r.food)),
      '总重 '+value(sum.grams)+' g，能量 '+value(sum.kcal)+' kcal',
      ...sum.totals.map(t=>t.name+' '+value(t.total)+(t.total==null?'':' '+t.unit)),
      '中国疾控中心营养与健康所 · 每 100 g 含量 × 实称克数 ÷ 100',
      '这份清单仅用于核对成分，实际添加或替换前请咨询执业兽医。'].join('\n');
  }
  function mount(root) {
    const list = root.querySelector('#ingredients');
    const sums = root.querySelector('#sums');
    const draw = () => { list.innerHTML=rows.map(line).join(''); update(); };
    function update() {
      const sum=calculate();
      Array.from(list.children).forEach((el,i)=>{
        const r=rows[i], bad=!!r.grams && !valid(r);
        el.querySelector('input').setAttribute('aria-invalid',String(bad));
        el.querySelector('small').textContent = bad?'填正数，最多七位整数、两位小数': valid(r)?value(r.food.kj*Number(r.grams)/418.4)+' kcal':'';
        el.querySelector('.print-line').textContent=r.food.label+'　'+r.grams+' g';
      });
      root.querySelectorAll('.tools button').forEach(b=>b.disabled=!sum);
      root.querySelector('.tools output').replaceChildren();
      if (!sum) {
        sums.innerHTML='<p class="wait-sum">填好每行克数后显示合计</p>';
        return;
      }
      sums.innerHTML = `<p class="total-energy"><b>${esc(value(sum.kcal))}</b> kcal</p>
        <dl><div><dt>可食重量</dt><dd>${value(sum.grams)} g</dd></div>
        ${sum.totals.map(t=>`<div><dt>${t.name}</dt><dd>${t.total==null?'数据不全':esc(value(t.total))+' '+t.unit}</dd></div>`).join('')}</dl>`;
    }
    list.addEventListener('input',e=>{
      if (!e.target.matches('input')) return;
      rows[e.target.closest('[data-line]').dataset.line].grams=e.target.value.trim();
      update();
    });
    list.addEventListener('change',e=>{
      if (!e.target.matches('select')) return;
      const el=e.target.closest('[data-line]'),r=rows[el.dataset.line];
      r.food=items.find(n=>n.code===Number(e.target.value));
      el.querySelector('a').href=official(r.food);
      el.querySelector('a').textContent='中国疾控 · '+r.food.official+' ↗';
      update();
    });
    list.addEventListener('click',e=>{
      if (!e.target.closest('[data-remove]')) return;
      const i=+e.target.closest('[data-line]').dataset.line;
      rows.splice(i,1); if (!rows.length) rows.push(blank());
      draw();list.children[Math.min(i,rows.length-1)].querySelector('select').focus();
    });
    root.querySelector('[data-add]').onclick=()=>{
      rows.push(blank(items.find(n=>!rows.some(r=>r.food===n))));
      draw();list.lastElementChild.querySelector('select').focus();
    };
    root.querySelector('[data-clear]').onclick=()=>{
      rows=[blank()];draw();list.querySelector('select').focus();
    };
    draw();
  }
  return {view,mount,copy};
};
