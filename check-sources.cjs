// 在项目目录运行 node check-sources.cjs。检查字段与文件，不代替原文审读。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname,f),'utf8');
global.window=global;
for(const f of ['fieldnotes','clinical','wellness','ingredients','content']) require('./data/'+f+'.js');
const {signals,photos,references,checked}=FIELD_NOTES;
const app = read('assets/app.js');
const credits=read('SOURCES.md');
function unique(list,key) {
  const ids=list.map(x=>x[key]);
  assert.ok(ids.length && ids.every(Boolean) && new Set(ids).size===ids.length,'空值或重复的 '+key);
}
function link(url) {
  assert.equal(new URL(url).protocol,'https:',url);
}
unique(signals,'id');
const clinic=FIELD_NOTES.clinical;
require('./data/first-aid.js');
const aid=FIRST_AID;
unique(aid.cases,'id');
const mapped=new Set();
for(const item of aid.cases) {
  assert.ok(item.menu && item.first && item.title && item.tools && item.steps.length && item.avoid && item.refs.length,item.id);
  for(const key of item.refs) {
    const ref=aid.sources[key];
    assert.ok(ref?.name && credits.includes(ref.url),key);
    link(ref.url);
  }
  assert.ok(item.lead && item.clues.length>=2,item.id);
  for(const [sign,action] of item.clues)assert.ok(sign && action,item.id);
  for(const target of [item.jump,item.next,...item.clues.map(row=>row[2])].filter(Boolean))
    assert.ok(aid.cases.some(x=>x.id===target),target);
  for(const id of item.signals) {
    assert.ok(!mapped.has(id) && signals.some(s=>s.id===id),id);
    mapped.add(id);
  }
}
for(const part of aid.kit.sections) {
  for(const key of part.refs)assert.ok(aid.sources[key]?.url,key);
  for(const [,action,target] of part.rows||[])assert.ok(action&&aid.cases.some(x=>x.id===target),target);
}
for(const ref of Object.values(aid.sources)){
  link(ref.url);
  assert.ok(credits.includes(ref.url),ref.name);
}
assert.deepEqual(aid.kit.sections.find(s=>s.examples).examples,[
  ['4 公斤','3.6 毫克','半片','1.8 毫克'],
  ['7 公斤','3.6 毫克','1 片','3.6 毫克'],
  ['15 公斤','16 毫克','半片','8 毫克']
]);
for(const id of clinic.urgent)assert.ok(mapped.has(id),id);
console.log('已核对现场急救',aid.cases.length,'项。');
const listed=Object.values(clinic.groups).join(' ').split(' ');
assert.deepEqual(listed.sort(),signals.map(s=>s.id).sort());
for(const id of clinic.urgent)assert.ok(signals.some(s=>s.id===id && s.alert.includes('立即')),id);
for(const s of signals) {
  assert.ok(clinic.aliases[s.id],s.id);
  for(const text of [s.title,s.observe,s.alert,...s.log])assert.doesNotMatch(text,/[一-龥] [一-龥]/,s.id+' 疑似混入搜索词');
  if(clinic.urgent.has(s.id))assert.ok(s.source.url,s.id);
  if(s.extra) {
    link(s.extra.url);
    assert.ok(s.species==='犬猫'&&s.extra.species!==s.source.species);
    assert.ok(credits.includes(s.extra.url));
  }
}
unique(photos,'id');
unique([...WELLNESS_DATA.sources,...references],'id');
unique(INGREDIENTS,'code');
assert.match(checked,/^\d{4}-\d{2}-\d{2}$/);
for(const x of signals) {
  assert.ok(['犬','猫','犬猫'].includes(x.species),x.id);
  assert.ok(x.title && x.observe && x.alert && x.log.length && x.source.org && x.source.topic,x.id);
  link(x.source.url);
}
for(const x of WELLNESS_DATA.series)assert.ok(signals.some(s=>s.series===x.id),x.id);
for(const x of references)link(x.url);
for(const x of photos) {
  link(x.url);
  assert.ok(x.author && credits.includes(x.url) && credits.includes(x.author),x.id);
  assert.ok(fs.statSync(path.join(__dirname,'assets/art',x.id+'.jpg')).size>0);
}
for(const x of INGREDIENTS) {
  assert.ok(credits.includes('/foodinfo/'+x.code+'.html'),x.label);
  assert.ok(Number.isFinite(x.kj)&&x.kj>0,x.label);
  for(const n of ['protein','fat','calcium','phosphorus'])
    assert.ok(x[n]===null || (Number.isFinite(x[n]) && x[n]>=0),x.label+' '+n);
}
for(const x of SITE_DATA.recipes) assert.ok(read(decodeURIComponent(x.download)).length,x.id);
require('./data/studies.js');
require('./data/course.js');
require('./data/cases.js');
require('./data/reader.js');
assert.equal(COURSE_READER.seasons.length,4);
for(const season of COURSE_READER.seasons) {
  const file='DP2053'+season.at(-1)+'.jpg';
  assert.ok(credits.includes('/'+file) && fs.statSync(path.join(__dirname,'assets/art',file)).size>0,file);
}
for(const l of COURSE_DATA.lessons){
  const section=COURSE_READER.chapters[l.id];
  assert.ok(section.source && section.loc && section.steps.length>=2 && section.check[4],l.id);
  assert.ok([0,1].includes(section.check[3]));
  for(const step of section.steps)assert.equal(step.length,l.id==='yinyang'?4:5);
}
require('./data/labs.js');
const {lessons,questions,papers}=COURSE_DATA;
unique(CLASS_LABS.items,'id');
unique(lessons,'id');
unique(questions,'id');
assert.equal(lessons.length,8);
function hasPage(l,page) {
  const [a,b]=l.pages.split('–').map(Number);
  return Number.isInteger(page)&&page>=a&&page<=b&&page<=25;
}
for(const l of lessons) {
  assert.ok(CLASS_LABS.items.some(x=>x.id===l.id),l.id);
  assert.ok(hasPage(l,l.oral[0])&&l.oral.length>1,l.id);
  const cases=COURSE_CASES[l.id],points=REVIEW_POINTS[l.id];
  assert.equal(cases.length,l.notes.length,l.id);
  assert.equal(points.length,l.practice.length,l.id);
  assert.ok(points.every(n=>cases[n-1]),l.id);
  for(const [page,scene,ask,a,b,key,why] of cases){
    assert.ok(hasPage(l,page)&&scene&&ask&&a&&b&&a!==b&&[0,1].includes(key)&&why,l.id);
  }
  for(const id of l.practice) assert.ok(questions.some(q=>q.id===id&&q.lessonId===l.id));
}
for(const lab of CLASS_LABS.items){
  const l=lessons.find(l=>l.id===(lab.lesson||lab.id));
  assert.ok(l&&hasPage(l,lab.page)&&hasPage(l,lab.end||lab.page),lab.id);
  assert.ok(lab.id==='yinyang'||lab.rows.length);
  for(const [,answer,detail] of lab.rows)assert.ok(detail&&lab.groups.includes(answer),lab.id);
}
for(const q of questions){
  assert.ok(hasPage(lessons.find(l=>l.id===q.lessonId),q.source.page),q.id);
  const keys=q.answerKey.correctOptionIds;
  assert.ok(keys.length&&keys.length<q.options.length&&keys.every(k=>q.options.some(o=>o.id===k)),q.id);
  assert.equal(q.kind==='multiple',keys.length>1,q.id);
}
for(const p of papers){
  unique(p.items,'questionId');
  for(const it of p.items)assert.ok(questions.some(q=>q.id===it.questionId),p.id);
}
console.log('已核对情境辨析',Object.values(COURSE_CASES).flat().length,'项。');
console.log('已核对互动实验',CLASS_LABS.items.length,'项。');
assert.ok(FIELD_NOTES.films.length && STUDIES.length);
for(const [id,title,author] of FIELD_NOTES.films) {
  assert.match(id,/^BV[a-zA-Z0-9]{10}$/);
  assert.ok(title && author && credits.includes('bilibili.com/video/'+id+'/'),title);
}
for(const p of STUDIES)assert.ok(p.journal && p.year && credits.includes('nature.com/articles/'+p.id),p.topic);
for(const f of ['index.html','course.html','data/fieldnotes.js','assets/app.js','assets/course.js'])
  assert.ok(!/youtu(?:be|\.be)/i.test(read(f)),f+' 视频平台');
for(const title of ['亚健康自查','保健系列','食养与养宠'])
  for(const f of ['index.html','assets/app.js','map.svg'])assert.ok(read(f).includes(title),title);
assert.ok(read('AGENTS.md').includes('编辑与发布标准.md') && read('编辑与发布标准.md').includes('查证'));
console.log('已核对',signals.length,'条症状、',photos.length,'张照片、',INGREDIENTS.length,'种食材、',SITE_DATA.recipes.length,'份食谱。');
