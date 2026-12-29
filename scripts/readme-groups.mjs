/** Compact root and fully expanded chapter READMEs share exactly the same source answers. */
import { bilingual } from './bilingual.mjs';
import { sampleIds } from './sample-ids.mjs';
export const safeFence=(language,source)=>{
 const max=Math.max(3,...[...String(source).matchAll(/`+/g)].map(m=>m[0].length+1));
 const fence='`'.repeat(max);
 return fence+language+'\n'+source.trim()+'\n'+fence;
};
export const codingId=i=>'C'+String(i+1).padStart(3,'0');
export const codingChapter=i=>'part-'+String(Math.floor(i/100)+1).padStart(2,'0');
export const theoryChapter=topic=>'readmes/theory/'+topic+'/README.md';
export const codingChapterPath=i=>'readmes/coding/'+codingChapter(i)+'/README.md';
const diagrams={
 Q052:'factory() executes\n  binding count = 0 <------- returned increment()\n  factory frame returns     closure retains binding\n  increment() -> count becomes 1 -> later call sees 1',
 Q077:'Lookup obj.key\n  obj (own properties) --miss--> prototype\n       --miss--> prototype of prototype --miss--> null\n       First matching descriptor wins; receiver remains obj.',
 Q189:'pending --fulfill(value)--> fulfilled(value)\n        \\--reject(reason)--> rejected(reason)\nfulfilled/rejected are settled; subsequent attempts cannot change outcome.',
 Q214:'Browser event loop (simplified)\n  Task (timer, input, script) -> JS call stack runs\n                  | stack becomes empty\n                  v\n  Microtask checkpoint -> drain promise reactions / queueMicrotask\n                  | when applicable\n                  v\n  Rendering opportunity -> next task',
 Q355:'GC roots (reachable globals, active bindings, etc.)\n  |\n  +--> object A --> object B     reachable: retain\n\n  object X <-----> object Y     unreachable cycle: collectible\n  Reclamation timing is engine-dependent.'
};
export function diagramFor(id){
 return diagrams[id]?'**Concept diagram**\n\n'+safeFence('text',diagrams[id]):'';
}
export function theoryExample(r,outputs){
 const e=sampleIds[r.id]?outputs[sampleIds[r.id]-1]:null;
 return [diagramFor(r.id),e?'**Illustration:** '+e.title+'\n\n'+safeFence('js',e.body)+'\n\n**Expected JSON:** '+e.expected:''].filter(Boolean).join('\n\n');
}
export function outputExample(r){
 return safeFence('js',r.body)+'\n\n**Expected JSON:**\n\n'+safeFence('json',typeof r.expected==='string'?r.expected:JSON.stringify(r.expected));
}
export function codingExample(t){
 return '**Sample solution**\n\n'+safeFence('js',t.solutionCode);
}
// All code remains available in section READMEs. Prioritize the first core tasks, then
// short complete solutions to maximize runnable examples in the size-limited root.
export function inlineCodingSet(tasks){
 const chosen=new Set();
 let budget=25900;
 const ranked=tasks.map((t,i)=>({i,cost:Buffer.byteLength(codingExample(t)+'\n\n')}));
 const candidates=[...ranked.slice(0,25),...ranked.slice(25).sort((a,b)=>a.cost-b.cost||a.i-b.i)];
 for(const r of candidates)if(r.cost<=budget){chosen.add(r.i);budget-=r.cost;}
 return chosen;
}
export function readmeGroups(concepts,outputs,tasks,label){
 const topics=[...new Set(concepts.map(c=>c.topic))], chosen=inlineCodingSet(tasks);
 return [
   ...topics.map(topic=>({title:label(topic),rows:concepts.filter(r=>r.topic===topic).map(r=>({id:r.id,question:r.q,body:bilingual(r.answer,r.hinglish,[theoryExample(r,outputs),(sampleIds[r.id]||diagrams[r.id])?'[Chapter]('+theoryChapter(r.topic)+'#'+r.id.toLowerCase()+')':''].filter(Boolean).join('\n\n'))}))})),
   {title:'Output prediction',rows:outputs.map(r=>({id:r.id,question:r.title,body:bilingual(r.explanation,r.hinglish,outputExample(r))}))},
   {title:'Coding exercises and sample solutions',rows:tasks.map((t,i)=>({id:codingId(i),question:t.title,body:bilingual(t.explanation,t.hinglish,[chosen.has(i)?codingExample(t):'','[Full code & tests]('+codingChapterPath(i)+'#'+codingId(i).toLowerCase()+')'].filter(Boolean).join('\n\n'))}))}
 ];
}
