import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';
const bank=JSON.parse(fs.readFileSync('qualifications-data.json','utf8'));const seen=new Set();const html=fs.readFileSync('qualifications.html','utf8');
let total=0;for(const q of bank){let counts=new Map(q.subjects.map(x=>[x,0]));assert(q.questions.length>0||q.officialQuestions?.length>0);const p='qualification-'+q.slug+'.html',content=fs.readFileSync(p,'utf8');assert(html.includes('href="'+p+'"'));assert(content.includes('https://denkikoujizukan.github.io/'+p));assert(content.includes(q.questions.length?'公式試験問題そのものではありません':'問題本文・選択肢・公式図は転載せず'));assert(fs.readFileSync('sitemap.xml','utf8').includes('/'+p+'</loc>'));assert(fs.readFileSync('analytics.js','utf8').includes('/'+p));assert(content.includes(q.source)&&content.includes(q.archive));for(const x of q.questions){assert(!seen.has(x.id));seen.add(x.id);assert.equal(x.options.length,q.choices);assert.equal(new Set(x.options).size,q.choices);assert(Number.isInteger(x.answer)&&x.answer>=0&&x.answer<x.options.length);assert(x.prompt.length>5);assert.equal(x.steps.length,3);assert.equal(x.labels.length,3);assert(q.subjects.includes(x.subject));counts.set(x.subject,counts.get(x.subject)+1);total++}if(q.questions.length)assert([...counts.values()].every(n=>n>0))}
const c={};vm.createContext(c);vm.runInContext(fs.readFileSync('qualification-bank.js','utf8'),c);assert.equal(JSON.stringify(c.qualificationBank),JSON.stringify(bank));new vm.Script(fs.readFileSync('qualification-app.js','utf8'));new vm.Script(fs.readFileSync('analytics.js','utf8'));
const root=fs.readFileSync('index.html','utf8');assert(root.includes('qualifications.html'));assert.equal((root.match(/class="card qualification-card"/g)||[]).length,bank.length+1);assert(root.includes('href="#denko2"'));for(const q of bank)assert(root.includes('href="qualification-'+q.slug+'.html"'));assert(fs.readFileSync('app.js','utf8').includes('ほかの資格を選ぶ'));console.log('Validated '+total+' original questions, '+bank.length+' qualification study pages, source links, unique IDs, choice counts, SEO and consent paths');

const known={denko1:{1:4,2:4,3:3,4:3,5:1,6:1,7:3,8:2,9:2,10:2,11:2,12:2,13:4,14:1,15:1,16:4,17:1,18:1,19:4,20:4,21:2,22:2,23:4,24:1,25:1,26:4,27:2,28:4,29:2,30:3,31:2,32:2,33:4,34:3,35:3,36:2,37:3,38:1,39:1,40:1,41:2,42:2,43:1,44:4,45:4,46:4,47:3,48:4,49:2,50:4},denken3Theory:{1:2,2:5,3:3,4:5,5:5,6:2,7:1,8:5,9:3,10:3,11:4,12:5,13:2,14:4,'15(a)':2,'15(b)':2,'16(a)':1,'16(b)':4,'17(a)':3,'17(b)':5,'18(a)':3,'18(b)':1},denken3Power:{1:2,2:5,3:5,4:1,5:5,6:3,7:3,8:2,9:3,10:2,11:3,12:4,13:2,14:2,'15(a)':5,'15(b)':5,'16(a)':3,'16(b)':3,'17(a)':4,'17(b)':4}};
const fcip='https://www.fcip-shiken.jp/pdf/r08_2dg_mondai.pdf';
const fcip1="https://www.fcip-shiken.jp/pdf/r08_1dg_mondai.pdf";
const paperKeys={
 [fcip1]:{1:3,2:2,3:3,4:2,5:2,6:2,7:1,8:4,9:3,10:4},
 [fcip]:{1:1,2:4,3:1,4:2,5:3,6:1,7:4,8:2,9:4,10:3,11:2,12:1,13:2,14:3,15:3,16:2,17:4,18:3,19:3,20:3},
 'https://www.shiken.or.jp/construction/upload/20251005_co_first_q01.pdf':known.denko1,
 'https://www.shiken.or.jp/chief/upload/20250831_ch_third_q01.pdf':known.denken3Theory,
 'https://www.shiken.or.jp/chief/upload/20250831_ch_third_q02.pdf':known.denken3Power,
 'https://www.shiken.or.jp/chief/upload/20250831_ch_third_q03.pdf':{1:5,2:2,3:4,4:3,5:3,6:2,7:3,8:3,9:3,10:2,11:2,12:4,13:3,14:3,'15(a)':4,'15(b)':2,'16(a)':2,'16(b)':4,'17(a)':2,'17(b)':2,'18(a)':2,'18(b)':3},
 'https://www.shiken.or.jp/chief/upload/20250831_ch_third_q04.pdf':{"1":5,"2":4,"3":1,"4":3,"5":4,"6":2,"7":5,"8":4,"9":1,"10":5,"11(a)":3,"11(b)":5,"12(a)":2,"12(b)":2,"13(a)":2,"13(b)":3}
};
let pastTotal=0;const papersSeen=new Map(),paperNumberSeen=new Set();
for(const q of bank){for(const x of q.officialQuestions||[]){const ref=paperKeys[x.paper];assert(ref,x.paper);assert(x.kind==='official-past');assert(!seen.has(x.id));seen.add(x.id);assert(!paperNumberSeen.has(x.paper+'#'+x.number));paperNumberSeen.add(x.paper+'#'+x.number);assert.equal(x.answer+1,ref[x.number],x.id);if(q.slug==='denki-sekokan1'){assert.equal(x.paper,fcip1);assert.equal(x.answers,fcip1+'#page=44');assert.equal(x.exam,'令和8年度（2026年）第一次検定（7月12日）');assert.deepEqual(x.options,['1','2','3','4']);assert.equal(x.page,[2,3,3,4,4,5,6,6,7,7][Number(x.number)-1]);assert(!x.commonPage&&!x.officialImage);assert(x.diagram.startsWith('sk1-'));assert.equal(q.officialPapers[fcip1].publisher,'一般財団法人 建設業振興基金');}else if(q.slug==='denki-sekokan2'){assert.equal(x.paper,fcip);assert.equal(x.answers,fcip+'#page=27');assert.equal(x.exam,'令和8年度（2026年）後期・第一次検定（11月8日）');assert.deepEqual(x.options,['1','2','3','4']);assert.equal(x.page,Number(x.number)<=2?2:Number(x.number)<=4?3:Number(x.number)<=7?4:Number(x.number)<=10?5:Number(x.number)<=14?6:Number(x.number)<=16?7:8);assert(!x.commonPage&&!x.officialImage);assert(x.diagram.startsWith('sk2-'));assert.equal(q.officialPapers[fcip].publisher,'一般財団法人 建設業振興基金');}else{assert.equal(x.options.length,q.choices);assert(x.paper.startsWith('https://www.shiken.or.jp/'));assert(x.answers.startsWith('https://www.shiken.or.jp/'));assert(x.exam.includes('令和7年度'));}assert(x.paper.endsWith('.pdf'));assert(x.answers.split('#')[0].endsWith('.pdf'));assert(!x.exam.includes('例題'));assert(Number.isInteger(x.page)&&x.page>0);if(q.slug==='denko1'&&x.number>=41){assert.equal(x.commonPage,13);assert.equal(x.page,x.number<=44?14:15)}assert.equal(x.steps.length,3);assert.equal(x.labels.length,3);assert(q.subjects.includes(x.subject));if(q.slug==='denken3'){const meta=q.officialPapers[x.paper];assert(meta&&meta.label===x.subject);assert(x.exam.includes(x.subject+'科目'));if(meta.label==='法規'){assert.equal(x.lawAsOf,'2025年4月1日');assert(x.diagram.startsWith('law-'));if(x.number==='1')assert.equal(x.commonPage,5);if(x.number.startsWith('12'))assert.equal(x.commonPage,16);}if(meta.label==='電力'){const n=Number.parseInt(x.number);assert.equal(x.page,n<15?n+3:n+4);if(n===15){assert.equal(x.commonPage,18);assert.equal(x.commonLabel,'共通流況曲線')}}}papersSeen.set(x.paper,(papersSeen.get(x.paper)||0)+1);pastTotal++}}
for(const [p,answers] of Object.entries(paperKeys))assert.equal(papersSeen.get(p),Object.keys(answers).length,p);
assert.equal(pastTotal,Object.values(paperKeys).reduce((n,k)=>n+Object.keys(k).length,0));console.log('Verified 160 actual written-exam references against official answer tables keyed by paper + question number.');

{
/* Exercise qualification-app.js through its actual click listener. Scope official practice by paper, and retain old IDs and sessions. */
const appSource=fs.readFileSync('qualification-app.js','utf8');
const thinking=bank.find(s=>s.slug==='denken3');
const byPaper=[...new Set(thinking.officialQuestions.map(x=>x.paper))].map(p=>thinking.officialQuestions.filter(x=>x.paper===p));
assert.equal(byPaper.length,4);assert.deepEqual(byPaper.map(xs=>xs.length),[22,20,22,16]);
const saveKey='denki-qualification-v1:denken3';
const oldId=byPaper[0][0].id;
const savedFixture={history:{[oldId]:{last:true,count:2}},bookmarks:[oldId],session:{ids:[oldId],index:0,answers:{},label:'公式過去問・理論'}};
const store=new Map([[saveKey,JSON.stringify(savedFixture)]]);
let listener;const root={dataset:{slug:'denken3'},innerHTML:'',addEventListener:(kind,cb)=>{assert.equal(kind,'click');listener=cb}};
const sandbox={qualificationBank:bank,document:{getElementById:id=>id==='qualificationPractice'?root:null},window:{},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}};
vm.createContext(sandbox);vm.runInContext(appSource,sandbox);
const select=(action,dataset={})=>listener({target:{closest:()=>({disabled:false,dataset:{action,...dataset}})}});
const get=()=>JSON.parse(store.get(saveKey));
assert(root.innerHTML.includes('公式過去問・理論科目')&&root.innerHTML.includes('公式過去問・電力科目')&&root.innerHTML.includes('公式過去問・機械科目'));
assert(root.innerHTML.includes('公式過去問・法規科目'));assert(root.innerHTML.includes('2025年4月1日時点'));assert(root.innerHTML.includes('つづきから'));select('resume');assert(root.innerHTML.includes('問1'));assert(root.innerHTML.includes(byPaper[0][0].paper));
select('home');
for(const [i,qs] of byPaper.entries()){
 select('start',{mode:'official-random',index:String(i)});assert.equal(get().session.ids.length,10);assert(get().session.ids.every(id=>qs.some(q=>q.id===id)));
 select('home');select('start',{mode:'official-all',index:String(i)});assert.deepEqual(get().session.ids,qs.map(x=>x.id));
 select('answer',{index:String(qs[0].answer)});assert(get().history[qs[0].id].last);select('home');
}
assert.equal(get().history[oldId].count,3);assert(get().bookmarks.includes(oldId));
select('start',{mode:'random'});assert(get().session.ids.every(id=>thinking.questions.some(x=>x.id===id)));
console.log('Verified paper-isolated practice, legacy session resume, answer history and original pool using actual app click handlers.');

}

// Cross-qualification totals remain consistent with the second-class data source.
const secondBank={};vm.createContext(secondBank);vm.runInContext(fs.readFileSync("questions.js","utf8")+";globalThis.counts=[OFF.length,Q.length]",secondBank);assert(secondBank.counts[0]>=222);assert(secondBank.counts[1]>=28);assert(secondBank.counts[0]+pastTotal>=362);assert(secondBank.counts[1]+total>=68);assert(fs.readFileSync("qualification-denko1.html","utf8").includes('id="exam-schedule"'));console.log("All "+(secondBank.counts[0]+secondBank.counts[1]+pastTotal+total)+" questions: "+(secondBank.counts[0]+pastTotal)+" official references and "+(secondBank.counts[1]+total)+" original.")

{
const set=bank.find(s=>s.slug==='denki-sekokan2'), cloned=structuredClone(bank);
const simulated=cloned.find(s=>s.slug===set.slug).officialQuestions[0];simulated.options.push('5');simulated.answer=4;
const id=set.officialQuestions[0].id,key='denki-qualification-v1:'+set.slug,old='denki-qualification-v1:denko1',save=new Map([[old,'legacy-fixture']]);let listener;
const root={dataset:{slug:set.slug},innerHTML:'',addEventListener:(k,cb)=>{listener=cb}};
const sandbox={qualificationBank:cloned,document:{getElementById:i=>i==='qualificationPractice'?root:null},window:{},localStorage:{getItem:k=>save.get(k)||null,setItem:(k,v)=>save.set(k,v)}};
vm.createContext(sandbox);vm.runInContext(fs.readFileSync('qualification-app.js','utf8'),sandbox);
const act=(action,dataset={})=>listener({target:{closest:()=>({disabled:false,dataset:{action,...dataset}})}});
assert(root.innerHTML.includes('本試験とは異なる練習'));assert(!root.innerHTML.includes('data-mode="random"'));act('start',{mode:'official-random',index:'0'});assert.equal(JSON.parse(save.get(key)).session.ids.length,10);
act('home');act('start',{mode:'official-all',index:'0'});assert.equal((root.innerHTML.match(/data-action="answer"/g)||[]).length,5);act('mark');act('answer',{index:'4'});assert(root.innerHTML.includes('正解！'));assert(root.innerHTML.includes('一般財団法人 建設業振興基金'));assert(root.innerHTML.includes('公式正答表'));assert.equal((root.innerHTML.match(/class="qualification-diagram"/g)||[]).length,3);assert.equal(save.get(old),'legacy-fixture');assert(JSON.parse(save.get(key)).bookmarks.includes(id));console.log('Verified isolated FCIP practice and hypothetical 5-option grading with actual click handlers.');
}
