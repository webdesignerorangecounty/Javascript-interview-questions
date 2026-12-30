import fs from 'node:fs';
import vm from 'node:vm';
import { blocks, verify } from './same-page.mjs';
import { readmeGroups, theoryChapter, codingChapterPath, codingId, codingExample, theoryExample, inlineCodingSet } from './readme-groups.mjs';
import { sampleIds } from './sample-ids.mjs';
import { attachBilingual, englishAnswer, hinglishAnswer } from './bilingual.mjs';
import { attachDeepDives, workedCases } from './deep-dive.mjs';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const lines=f=>read(f).trim().split(/\r?\n/).filter(l=>l && !l.startsWith('#'));
const concepts=lines('content/core.tsv').map((line,i)=>{ const a=line.split('|');assert.equal(a.length,4,'concept row '+(i+1));const [topic,level,q,answer]=a;assert.ok(q.length>12 && answer.length>35);return {topic,level,q,answer};});
const outputs=lines('content/outputs.txt').map((line,i)=>{const a=line.split('~!~');assert.equal(a.length,5,'output row '+(i+1));const [title,level,body,expected,explanation]=a;return {title,level,body:JSON.parse(body),expected:JSON.parse(expected),explanation};});
const exercises=JSON.parse(read('exercises/catalog.json'));
const label=s=>s.replace(/^\d+-/,'').split('-').map(w=>w==='dom'?'DOM':w==='intl'?'Intl':w==='regexp'?'RegExp':w[0].toUpperCase()+w.slice(1)).join(' ');
const theoryReadme=concepts.map((r,i)=>({...r,id:'Q'+String(i+1).padStart(3,'0')}));
const outputReadme=lines('content/outputs.txt').map((x,i)=>{const [title,level,body,expected,explanation]=x.split('~!~');return {id:'O'+String(i+1).padStart(3,'0'),title,level,body:JSON.parse(body),expected,explanation}});
const languageCoverage=attachBilingual(theoryReadme,outputReadme,exercises);
attachDeepDives(theoryReadme,outputReadme);
// Validate each canonical question independently, not by searching for a shared label.
function ordered(body,parts,id){
 let cursor=0;
 for(const part of parts){
  const at=body.indexOf(part,cursor);
  assert.ok(at>=cursor, 'Missing or misplaced content: '+id+' / '+part.slice(0,80));
  cursor=at+part.length;
 }
 assert.equal((body.match(/\*\*English:\*\*/g)||[]).length,1,id+' English label');
 assert.equal((body.match(/\*\*Hinglish:\*\*/g)||[]).length,1,id+' Hinglish label');
 const tail=body.slice(body.indexOf(parts.at(-1))+parts.at(-1).length);
 assert.ok(!tail.includes('```'),id+' code must precede Hinglish');
}
function questionBody(doc,id){
 const marker='## '+id+'\n';
 const start=doc.indexOf(marker);
 assert.ok(start>=0,'Missing question heading '+id);
 const end=doc.indexOf('\n---\n',start);
 return doc.slice(start,end<0?undefined:end);
}
for(const r of theoryReadme){
 const body=questionBody(read('questions/'+r.topic+'.md'),r.id);
 const parts=[englishAnswer(r.answer),r.deepDive.english];
 if(sampleIds[r.id]){
  const sample=outputReadme[sampleIds[r.id]-1];
  parts.push(sample.body,sample.expected);
 }
 parts.push(hinglishAnswer(r.hinglish),r.deepDive.hinglish);
 ordered(body,parts,r.id);
}
for(const r of outputReadme){
 ordered(questionBody(read('output-prediction/README.md'),r.id),[englishAnswer(r.explanation),r.deepDive.english,r.body,r.expected,hinglishAnswer(r.hinglish),r.deepDive.hinglish],r.id);
}
for(const r of exercises){
 const doc=read('exercises/problems/'+r.slug+'.md');
 ordered(doc,[englishAnswer(r.explanation),r.solutionCode,'## Fixture contract',hinglishAnswer(r.hinglish)],r.slug);
}
// Each rendered chapter has complete English and Hinglish answers plus full code
// where the source supplies a runnable illustration or sample implementation.
function expandedBody(doc,id){
 const mark='### '+id+'\n';
 const start=doc.indexOf(mark);
 assert.ok(start>=0,'Expanded chapter anchor absent '+id);
 const end=doc.indexOf('\n### ',start+mark.length);
 return doc.slice(start,end<0?undefined:end);
}
let chapterTheoryCodeCount=0,chapterDiagramCount=0,chapterCodingCount=0;
const checkedChapterFiles=new Set();
for(const r of theoryReadme){
 const file=theoryChapter(r.topic), doc=read(file), body=expandedBody(doc,r.id);
 checkedChapterFiles.add(file);
 const example=theoryExample(r,outputReadme);
 const parts=[englishAnswer(r.answer),r.deepDive.english];
 if(example)parts.push(example);
 parts.push(hinglishAnswer(r.hinglish),r.deepDive.hinglish);
 ordered(body,parts,r.id+' expanded');
 if(sampleIds[r.id])chapterTheoryCodeCount++;
 if(example.includes('**Concept diagram**'))chapterDiagramCount++;
}
for(const [i,t] of exercises.entries()){
 const file=codingChapterPath(i), doc=read(file), body=expandedBody(doc,codingId(i));
 checkedChapterFiles.add(file);
 ordered(body,[englishAnswer(t.explanation),codingExample(t),workedCases(t),hinglishAnswer(t.hinglish)],codingId(i)+' expanded');
 assert.ok(body.includes('../../../exercises/problems/'+t.slug+'.md'));
 chapterCodingCount++;
}
for(const file of checkedChapterFiles) assert.ok(Buffer.byteLength(read(file),'utf8')<500*1024,file+' exceeds GitHub display cap');
assert.equal(chapterTheoryCodeCount,Object.keys(sampleIds).length);
assert.equal(chapterCodingCount,exercises.length);
assert.equal(chapterDiagramCount,21);
const groups=readmeGroups(theoryReadme,outputReadme,exercises,label), same=blocks(groups), readme=read('README.md');
assert.ok(readme.includes(same.index)&&readme.includes(same.answers),'README navigation drift: run npm run build');
verify(readme,groups);
const rootCode=inlineCodingSet(exercises);
for(const [i,t] of exercises.entries()){
 const body=expandedBody(readme,codingId(i));
 assert.ok(body.includes(codingChapterPath(i)+'#'+codingId(i).toLowerCase()));
 assert.equal(body.includes(codingExample(t)),rootCode.has(i),codingId(i)+' root complete inline code');
}
for(const r of theoryReadme){
 const body=expandedBody(readme,r.id), example=theoryExample(r,outputReadme);
 if(example)assert.ok(body.includes(example),r.id+' root inline example or diagram');
}

const wanted=process.argv[2];const mode=process.argv[3]||'solution';
const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
assert.equal(new Set(concepts.map(x=>normalize(x.q))).size,concepts.length);
assert.equal(new Set(concepts.map(x=>normalize(x.answer))).size,concepts.length);
assert.equal(new Set(outputs.map(x=>normalize(x.title))).size,outputs.length);
assert.equal(new Set(outputs.map(x=>x.body)).size,outputs.length);
assert.equal(new Set(exercises.map(x=>x.slug)).size,exercises.length);
assert.equal(new Set(exercises.map(x=>x.entryFn)).size,exercises.length);
const levels=['Beginner','Intermediate','Advanced'];
for(const c of [...concepts,...outputs])assert.ok(levels.includes(c.level));
const allConcepts=concepts.length+outputs.length+exercises.length;
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
let oPass=0,ePass=0,asserts=0; const fails=[];
const selected=wanted?exercises.filter(x=>x.slug===wanted):exercises;if(wanted)assert.equal(selected.length,1,'Unknown slug: '+wanted);
function normalizeResult(x){return JSON.parse(JSON.stringify(x))}
async function bounded(p){let id;try{return await Promise.race([p,new Promise((_,reject)=>{id=setTimeout(()=>reject(new Error('test timeout')),2000);})]);}finally{clearTimeout(id);}}
if(!wanted){
 for(const x of outputs){try{const v=await bounded(new AsyncFunction(x.body)());assert.deepEqual(normalizeResult(v),x.expected);oPass++;}catch(err){fails.push(x.title+': '+err.message);}}
}
for(const x of selected){
 try{
  const source=read('exercises/'+mode+'/'+x.slug+'.cjs');assert.equal(mode==='solution'?source.trim()===x.solutionCode.trim():true,true);
  for(const t of x.tests){
   const sandbox=vm.createContext({module:{exports:{}},exports:{},console:{log(){}},setTimeout,clearTimeout,setInterval,clearInterval,queueMicrotask});
   new vm.Script(source).runInContext(sandbox,{timeout:500});
   assert.equal(typeof sandbox.module.exports[x.entryFn],'function','export '+x.entryFn);
   const result=await bounded(new vm.Script('(async()=>{'+t.code+'})()').runInContext(sandbox,{timeout:500}));
   assert.deepEqual(normalizeResult(result),t.expected,t.label);
   asserts++;
  }
  ePass++;
 }catch(err){fails.push(x.title+': '+err.message)}
}
console.log(JSON.stringify({runtime:process.version,concepts:concepts.length,outputCases:outputs.length,codingExercises:exercises.length,total:allConcepts,outputPassed:oPass,exercisePassed:ePass,fixtureAssertions:asserts,bilingualCoverage:languageCoverage,readmeBytes:Buffer.byteLength(readme,'utf8'),rootInlineCoding:rootCode.size,expandedChapterFiles:checkedChapterFiles.size,chapterTheoryCodeCount,chapterDiagramCount,chapterCodingCount,deepDiveTheory:theoryReadme.length,deepDiveOutputs:outputReadme.length,workedCodingChapters:exercises.length,failures:fails},null,2));
if(fails.length)process.exitCode=1;
