import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import {fileURLToPath} from 'node:url';import path from 'node:path';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));const read=n=>fs.readFileSync(path.join(root,n),'utf8');
const ctx={};vm.createContext(ctx);vm.runInContext(read('questions.js')+';globalThis.out={Q,OFF,CAT,SRC}',ctx);
const {Q,OFF,CAT,SRC}=ctx.out;const all=[...Q,...OFF];let ids=new Set;
const officialKey='ニハハニロロハハニロイハロイロニロニイニロハハニロロニイハイロイニイイニイニイハロイハニニハハイロロ';
for(const q of all){assert.match(q.id,/^[A-Z0-9]+$/);assert(!ids.has(q.id),'duplicate '+q.id);ids.add(q.id);assert(CAT.some(x=>x.id===q.cat),q.id);assert(q.stem&&q.topic&&q.reason,q.id);assert.equal(q.choices.length,4,q.id);assert.equal(q.why.length,4,q.id);assert(Number.isInteger(q.a)&&q.a>=0&&q.a<4,q.id);assert(q.why.every(x=>typeof x==='string'&&x.length>2),q.id);if(q.kind==='official'){assert(q.page>0,q.id);assert(/^[1-9][0-9]*$/.test(String(q.number)),q.id);assert.deepEqual([...q.choices],['イ','ロ','ハ','ニ'],q.id);if((q.examId||'2026-lower')==='2026-lower'){assert.equal('イロハニ'[q.a],officialKey[q.number-1],'official key '+q.id);assert(q.number<=50);assert(q.page>=5&&q.page<=13);if(q.number>=31)assert.equal(q.shared,15,q.id)}}else assert(SRC[q.source],q.id)}
assert.equal(new Set(OFF.map(q=>(q.examId||'2026-lower')+'-'+q.number)).size,OFF.length);
for(const x of ['P04','P27','P31','T01','K01','W01','L01'])assert(ids.has(x),'existing ID lost');
assert(read('kakomon.html').includes('公式PDF参照 '+OFF.length+'問'));
assert(read('index.html').includes('公式過去問PDF参照'+OFF.length+'問'));
for(const p of ['','kakomon.html','exam-2027.html','privacy.html'])assert(read('sitemap.xml').includes('https://denkikoujizukan.github.io/'+p+'</loc>'));
assert(read('index.html').includes('google-site-verification'));
assert(read('analytics.js').includes('G-G18J14BE1V'));
console.log('Validated '+all.length+' unique questions ('+OFF.length+' official, '+Q.length+' original), exact 2026 lower answer key, metadata, sitemap, preserved IDs');
