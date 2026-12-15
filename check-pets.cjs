// node check-pets.cjs — 本地助手匹配回归，不代替临床审核。
const assert=require('node:assert/strict');
const assess=require('./assets/pet-rules.js');
global.window=global;
require('./data/first-aid.js');
const cat={species:'猫',sex:'公',weight:'4.5'};
const dog={species:'犬',weight:'15',meds:'胰岛素'};
const tests=[
  ['口吐白沫，没有抽搐','foam'],['呼吸很费力，突然吐白沫','resp'],
  ['口吐白沫，叫不醒，没有正常呼吸','faint'],['吞了玩具，吸不进气','choke'],
  ['四肢乱蹬，抽搐，嘴边有白沫','seizure'],['血流不止','bleed'],
  ['高温暴晒流口水','heat'],['不小心吃了巧克力','toxin',dog],
  ['误服了布洛芬','medicine'],['刚滴了犬用驱虫药','permethrin'],
  ['舔了百合的花粉','lily'],['咬到蟾蜍后大量流口水','toad'],
  ['吞了一根绳子','foreign'],['一直干呕吐不出','bloat',dog],
  ['反复呕吐还拉血','vomit'],['反复蹲猫砂盆，只有几滴','urine'],
  ['走不稳，有些发抖','sugar',dog],['突然脸肿起来了','face'],
  ['爪子被蜜蜂蜇了','sting'],['被狗咬伤','bite'],
  ['从高处摔下','injury'],['爪垫烫伤','burn'],['洁厕液进眼睛','chemical'],
  ['眼睛被抓伤','eye'],['没有抽搐也没有呕吐',undefined],
  ['尿不出来，没有尿血','urine'],['发抖',undefined],['吃了百合','toxin',dog],
  ['无呼吸','faint',cat,['resp']],['有点不舒服','resp',dog,['resp']],
  ['','toxin',cat,['toxin']],['一直吐白沫，抽搐','faint',dog,['faint']],
  ['叫不醒，没呼吸','faint',dog],['呼吸很急，还站不起来','resp']
];
const all=new Set(FIRST_AID.cases.map(c=>c.id));
for(const [sign,id,pet=cat,flags] of tests){
  const out=assess(pet,sign,flags);
  assert.equal(out.ids[0],id,sign);
  out.ids.forEach(x=>assert.ok(all.has(x),x));
}
assert.deepEqual(FIRST_AID.cases.filter(c=>!tests.some(t=>t[1]===c.id)),[]);
assert.ok(assess(cat,'尿不出来').hints.join('').includes('公猫'));
assert.ok(!assess(dog,'尿不出来').hints.join('').includes('公猫'));
assert.equal(assess(cat,'最近不吃东西').symptom,'appetite');
assert.equal(assess(cat,'最近经常拉稀').symptom,'digestion');
assert.equal(assess(cat,'没有抽搐，也没吐白沫').ids.length,0);
assert.ok(!assess(cat,'尿不出来').onInsulin);
console.log('已检查助手 '+tests.length+' 组输入、物种、档案及急症顺序。');
