import fs from 'node:fs';
import vm from 'node:vm';
import { blocks, verify } from './same-page.mjs';
import { readmeGroups } from './readme-groups.mjs';
import { attachBilingual, bilingual } from './bilingual.mjs';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const lines=f=>read(f).trim().split(/\r?\n/).filter(l=>l && !l.startsWith('#'));
const concepts=lines('content/core.tsv').map((line,i)=>{ const a=line.split('|');assert.equal(a.length,4,'concept row '+(i+1));const [topic,level,q,answer]=a;assert.ok(q.length>12 && answer.length>35);return {topic,level,q,answer};});
const outputs=lines('content/outputs.txt').map((line,i)=>{const a=line.split('~!~');assert.equal(a.length,5,'output row '+(i+1));const [title,level,body,expected,explanation]=a;return {title,level,body,expected:JSON.parse(expected),explanation};});
const exercises=JSON.parse(read('exercises/catalog.json'));
const label=s=>s.replace(/^\d+-/,'').split('-').map(w=>w==='dom'?'DOM':w==='intl'?'Intl':w==='regexp'?'RegExp':w[0].toUpperCase()+w.slice(1)).join(' ');
const theoryReadme=concepts.map((r,i)=>({...r,id:'Q'+String(i+1).padStart(3,'0')}));
const outputReadme=lines('content/outputs.txt').map((x,i)=>{const [title,level,body,expected,explanation]=x.split('~!~');return {id:'O'+String(i+1).padStart(3,'0'),title,level,body,expected,explanation}});
const languageCoverage=attachBilingual(theoryReadme,outputReadme,exercises);
for(const r of theoryReadme) assert.ok(read('questions/'+r.topic+'.md').includes(bilingual(r.answer,r.hinglish)),'Missing chapter bilingual answer '+r.id);
for(const r of outputReadme) assert.ok(read('output-prediction/README.md').includes(bilingual(r.explanation,r.hinglish)),'Missing output bilingual answer '+r.id);
for(const r of exercises){const doc=read('exercises/problems/'+r.slug+'.md');assert.ok(doc.includes(bilingual(r.explanation,r.hinglish))&&doc.includes(r.solutionCode),'Missing coding explanation or code '+r.slug);}
const groups=readmeGroups(theoryReadme,outputReadme,exercises,label), same=blocks(groups), readme=read('README.md');
assert.ok(readme.includes(same.index)&&readme.includes(same.answers),'README navigation drift: run npm run build');
verify(readme,groups);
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
console.log(JSON.stringify({runtime:process.version,concepts:concepts.length,outputCases:outputs.length,codingExercises:exercises.length,total:allConcepts,outputPassed:oPass,exercisePassed:ePass,fixtureAssertions:asserts,bilingualCoverage:languageCoverage,readmeBytes:Buffer.byteLength(readme,'utf8'),failures:fails},null,2));
if(fails.length)process.exitCode=1;
