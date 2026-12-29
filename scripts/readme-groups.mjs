/** All bilingual answers, with full exercise code and fixtures in linked documents. */
import { bilingual } from './bilingual.mjs';
import { sampleIds } from './sample-ids.mjs';
const safeFence=(language,source)=>{
 const max=Math.max(3,...[...String(source).matchAll(/`+/g)].map(m=>m[0].length+1));
 const fence='`'.repeat(max);
 return fence+language+'\n'+source.trim()+'\n'+fence;
};
export function readmeGroups(concepts,outputs,tasks,label){
 const topics=[...new Set(concepts.map(c=>c.topic))];
 return [
   ...topics.map(topic=>({title:label(topic),rows:concepts.filter(r=>r.topic===topic).map(r=>({id:r.id,question:r.q,body:bilingual(r.answer,r.hinglish,sampleIds[r.id]?'[Runnable example](questions/'+r.topic+'.md#'+r.id.toLowerCase()+')':'')}))})),
   {title:'Output prediction',rows:outputs.map(r=>({id:r.id,question:r.title,body:bilingual(r.explanation,r.hinglish,safeFence('js',r.body)+'\n\n**Expected JSON:**\n\n'+safeFence('json',typeof r.expected==='string'?r.expected:JSON.stringify(r.expected)))}))},
   {title:'Coding exercises and sample solutions',rows:tasks.map((t,i)=>({id:'C'+String(i+1).padStart(3,'0'),question:t.title,body:bilingual(t.explanation,t.hinglish,'[Full problem, code & test cases](exercises/problems/'+t.slug+'.md)')}))}
 ];
}
