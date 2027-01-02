import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url))), read=n=>fs.readFileSync(path.join(root,n),'utf8'), questions=read('questions.js'),appsrc=read('app.js');
const data={};vm.createContext(data);vm.runInContext(questions+';globalThis.items=[...Q,...OFF]',data);
function harness(hash='',initial=null){
 const content={innerHTML:read('index.html').match(/<main id="app"[^>]*>([\s\S]*?)<\/main>/)[1],focus(){},scrollIntoView(){}}, noop={addEventListener(){},focus(){},scrollIntoView(){},classList:{toggle(){},remove(){}},setAttribute(){}};
 let route;const storage=new Map(initial?[['denki-dojo-v1',JSON.stringify(initial)]]:[]);
 const loc={hash,pathname:'/',search:'?qa=1'},handlers={};
 const document={querySelector(sel){if(sel==='#app')return content;if(sel==='#figureDialog')return {...noop,open:false,close(){},showModal(){}};return noop},querySelectorAll(){return[]},addEventListener(n,cb){handlers[n]=cb}};
 const ctx={document,window:{scrollTo(){},denkiTrack(){},addEventListener(n,cb){if(n==='hashchange')route=cb}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},location:loc,history:{replaceState(){loc.hash=''}},console};
 vm.createContext(ctx);vm.runInContext(questions+'\n'+appsrc,ctx);
 return {html:()=>content.innerHTML,click:dataset=>handlers.click({target:{closest:()=>({dataset,id:'',disabled:false})}}),record:()=>JSON.parse(storage.get('denki-dojo-v1')||'null'),hash:h=>{loc.hash=h;route()}};
}
for(const q of data.items){
 const h=harness('#q='+q.id); assert(h.html().includes(q.topic),q.id);assert.equal((h.html().match(/class="option /g)||[]).length,4,q.id);
 if(q.kind==='official'){assert(h.html().includes(q.officialImage.stem.src),q.id);for(const x of q.officialImage.choices||[q.officialImage.panel])assert(h.html().includes(x.src),q.id);assert(h.html().includes('#page='+q.page),q.id);if(q.shared)assert(h.html().includes('共有配線図 p.'+q.shared),q.id)}
 h.click({action:'select',index:String(q.a)});h.click({action:'grade'});assert(h.html().includes('✓ 正解！'),q.id);assert(h.html().includes('全選択肢の理由を見る'),q.id);assert.equal(h.record().history[q.id].correct,1,q.id);h.click({action:'bookmark'});assert(h.record().bookmarks.includes(q.id),q.id);
 const wrong=harness('#q='+q.id);wrong.click({action:'select',index:String((q.a+1)%4)});wrong.click({action:'grade'});assert(wrong.html().includes('もう一歩！'),q.id);assert.equal(wrong.record().history[q.id].last,false,q.id)
}
const qualificationCount=JSON.parse(read('qualifications-data.json')).filter(x=>x.questions.length>0).length+1;const hub=harness();assert.equal((hub.html().match(/class="card qualification-card"/g)||[]).length,qualificationCount);assert(!hub.html().includes('data-mode="random"'));assert(hub.html().includes('href="#denko2"'));hub.hash('#denko2');assert(hub.html().includes('まずは公式過去問10問'));hub.hash('');assert.equal((hub.html().match(/class="card qualification-card"/g)||[]).length,qualificationCount);
const h=harness('#denko2');assert(h.html().includes('第二種電気工事士'));assert(h.html().includes('年度別過去問一覧'));h.click({action:'start',mode:'official-set',id:'2026-lower'});assert.equal(h.record().session.ids.length,data.items.filter(q=>q.kind==='official'&&(q.examId||'2026-lower')==='2026-lower').length);let ids=h.record().session.ids;h.hash('#q=P04');assert(h.html().includes('中断中の練習'));assert.deepEqual(h.record().session.ids,ids);h.click({action:'resume'});assert(h.html().includes('第1問 / '));assert.deepEqual(h.record().session.ids,ids);
const u=harness();u.click({action:'start',mode:'official-set',id:'2026-upper'});assert.equal(u.record().session.ids.length,data.items.filter(q=>q.examId==='2026-upper').length);assert(u.record().session.ids.every(id=>id.startsWith('U')));
const linked=harness('#q=U01');linked.click({action:'select',index:'0'});linked.click({action:'grade'});assert(linked.html().includes('material-resistance.html'));
const v=harness();v.click({action:'start',mode:'official-set',id:'2025-lower'});assert.equal(v.record().session.ids.length,data.items.filter(q=>q.examId==='2025-lower').length);assert(v.record().session.ids.every(id=>id.startsWith('V')));
const r7u=harness();r7u.click({action:'start',mode:'official-set',id:'2025-upper'});assert.equal(r7u.record().session.ids.length,data.items.filter(q=>q.examId==='2025-upper').length);assert(r7u.record().session.ids.every(id=>id.startsWith('R7U')));
const r6l=harness();r6l.click({action:'start',mode:'official-set',id:'2024-lower'});assert.equal(r6l.record().session.ids.length,data.items.filter(q=>q.examId==='2024-lower').length);assert(r6l.record().session.ids.every(id=>id.startsWith('R6L')));
const r6u=harness();r6u.click({action:'start',mode:'official-set',id:'2024-upper'});assert.equal(r6u.record().session.ids.length,data.items.filter(q=>q.examId==='2024-upper').length);assert(r6u.record().session.ids.every(id=>id.startsWith('R6U')));
const r5la=harness();r5la.click({action:'start',mode:'official-set',id:'2023-lower-am'});assert.equal(r5la.record().session.ids.length,data.items.filter(q=>q.examId==='2023-lower-am').length);assert(r5la.record().session.ids.every(id=>id.startsWith('R5LA')));
const r5lp=harness();r5lp.click({action:'start',mode:'official-set',id:'2023-lower-pm'});assert.equal(r5lp.record().session.ids.length,data.items.filter(q=>q.examId==='2023-lower-pm').length);assert(r5lp.record().session.ids.every(id=>id.startsWith('R5LP')));
const r5ua=harness();r5ua.click({action:'start',mode:'official-set',id:'2023-upper-am'});assert.equal(r5ua.record().session.ids.length,data.items.filter(q=>q.examId==='2023-upper-am').length);assert(r5ua.record().session.ids.every(id=>id.startsWith('R5UA')));
const r5up=harness();r5up.click({action:'start',mode:'official-set',id:'2023-upper-pm'});assert.equal(r5up.record().session.ids.length,data.items.filter(q=>q.examId==='2023-upper-pm').length);assert(r5up.record().session.ids.every(id=>id.startsWith('R5UP')));
console.log('App rendering/answers/wrong answers/bookmarks: '+data.items.length+' questions; official set and deep link resume verified.');

const circuitQA=harness('#q=P01');circuitQA.click({action:'select',index:'3'});circuitQA.click({action:'grade'});assert.equal((circuitQA.html().match(/class="circuit-step"/g)||[]).length,4);assert.equal((circuitQA.html().match(/class="circuit-walkthrough"/g)||[]).length,1);

for(const q of data.items.filter(q=>q.visual?.type==="walkthrough")){const h=harness("#q="+q.id);h.click({action:"select",index:String(q.a)});h.click({action:"grade"});assert(q.visual.steps.length>=3,q.id);assert.equal((h.html().match(/class="circuit-step"/g)||[]).length,q.visual.steps.length,q.id);assert.equal((h.html().match(/<svg viewBox=/g)||[]).length>=q.visual.steps.length,true,q.id)}

for(const id of ["W05","W06","W07"]){const h=harness("#q="+id);assert(h.html().includes("部屋A"),id+" prompt absent");assert(h.html().includes("部屋B"),id+" prompt absent");assert(h.html().includes("data-action=\"figure\""),id+" zoom absent");assert(!h.html().includes("class=\"circuit-step\""),id+" answer revealed before grade");}

assert.equal(data.items.filter(q=>q.visual?.type==="walkthrough"||q.visual?.type==="switchDivider").length,data.items.length,"All questions must include beginner walkthroughs");

const randomQA=harness();randomQA.click({action:'start',mode:'random'});assert.equal(randomQA.record().session.ids.length,10);assert(randomQA.record().session.ids.every(id=>data.items.find(q=>q.id===id)?.kind==='official'));assert.equal(new Set(randomQA.record().session.ids).size,10);
const originalQA=harness();originalQA.click({action:'start',mode:'original-random'});assert.equal(originalQA.record().session.ids.length,10);assert(originalQA.record().session.ids.every(id=>data.items.find(q=>q.id===id)?.kind!=='official'));assert(originalQA.record().session.label.includes('オリジナル理解度チェック'));
console.log('Official random 10 and distinct original diagnostics verified.');

// Answer the complete paper in printed order; reload mid-paper and preserve selections, bookmarks, history.
{let paper=harness("#denko2");paper.click({action:"start",mode:"official-set",id:"2026-lower"});const key="ニハハニロロハハニロイハロイロニロニイニロハハニロロニイハイロイニイイニイニイハロイハニニハハイロロ";assert.equal(paper.record().session.ids.length,50);for(let i=0;i<50;i++){const id="P"+String(i+1).padStart(2,"0");assert.equal(paper.record().session.ids[i],id);paper.click({action:"select",index:String("イロハニ".indexOf(key[i]))});paper.click({action:"grade"});assert(paper.html().includes("✓ 正解！"),id);if(i===22){paper.click({action:"bookmark"});const snapshot=paper.record();paper=harness("",snapshot);paper.hash("#denko2");paper.click({action:"resume"});assert(paper.record().bookmarks.includes(id));assert.equal(paper.record().session.answers[id],"イロハニ".indexOf(key[i]));assert(paper.html().includes("✓ 正解！"))}paper.click({action:"next"})}assert.equal(Object.keys(paper.record().history).length,50);assert(Object.values(paper.record().history).every(x=>x.last&&x.correct===1));console.log("R8 finished 50/50 with mid-paper resume/history/bookmark retained.")}
