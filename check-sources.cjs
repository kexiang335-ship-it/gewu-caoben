// 在项目目录运行 node check-sources.cjs。检查字段与文件，不代替原文审读。
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const read = f => fs.readFileSync(path.join(__dirname,f),'utf8');
global.window=global;
for(const f of ['fieldnotes','wellness','ingredients','content']) require('./data/'+f+'.js');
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
const videos=[...app.matchAll(/'(PL[a-zA-Z0-9_-]{20,})'/g)];
assert.ok(videos.length,'护理视频');
for(const [,id] of videos)assert.ok(credits.includes('playlist?list='+id),'视频出处 '+id);
assert.ok(read('AGENTS.md').includes('编辑与发布标准.md') && read('编辑与发布标准.md').includes('查证'));
console.log('已核对',signals.length,'条症状、',photos.length,'张照片、',INGREDIENTS.length,'种食材、',SITE_DATA.recipes.length,'份食谱。');
