/** Same-page data: all theory answers, code tracing cases, and tested coding solutions. */
const safeFence=(language,source)=>{
 const max=Math.max(3,...[...String(source).matchAll(/`+/g)].map(m=>m[0].length+1));
 const fence='`'.repeat(max);
 return fence+language+'\n'+source.trim()+'\n'+fence;
};
export function readmeGroups(concepts,outputs,tasks,label){
 const topics=[...new Set(concepts.map(c=>c.topic))];
 return [
   ...topics.map(topic=>({title:label(topic),rows:concepts.filter(r=>r.topic===topic).map(r=>({id:r.id,question:r.q,body:'**Level:** '+r.level+'\n\n'+r.answer}))})),
   {title:'Output prediction',rows:outputs.map(r=>({id:r.id,question:r.title,body:'**Level:** '+r.level+'\n\nWhat value does this standalone async function return?\n\n'+safeFence('js',r.body)+'\n\n**Expected JSON:**\n\n'+safeFence('json',typeof r.expected==='string'?r.expected:JSON.stringify(r.expected))+'\n\n'+r.explanation}))},
   {title:'Coding exercises and sample solutions',rows:tasks.map((t,i)=>({id:'C'+String(i+1).padStart(3,'0'),question:t.title,body:'**Level:** '+t.difficulty+' · [Task, tests & files](exercises/problems/'+t.slug+'.md)\n\n'+t.prompt+'\n\n**Solution:**\n\n'+safeFence('js',t.solutionCode)}))}
 ];
}
