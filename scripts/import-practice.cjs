const fs=require('node:fs'), path=require('node:path'),vm=require('node:vm'), assert=require('node:assert/strict');
const source=process.argv[2]; if(!source)throw Error('Provide the authorized Mohit Decodes Practice Lab public/data directory');
const sourceRows=JSON.parse(fs.readFileSync(path.join(source,'problems-index.json')));
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'');
const seenFns=new Set, seenTexts=new Set, seenCode=new Set, selected=[], failed=[];
const sourceOrder=sourceRows.filter(r=>['js','dsa'].includes(r.track)&&!/[0-9]+k|-[0-9]+(?:-v[0-9]+)?$/.test(r.slug));
async function run(code,test,entry){
 const context=vm.createContext({module:{exports:{}},exports:{},console:{log(){}},setTimeout,clearTimeout,setInterval,clearInterval,queueMicrotask});
 new vm.Script(code).runInContext(context,{timeout:250});
 if(typeof context.module.exports[entry]!=='function')throw Error('missing entry');
 const script=new vm.Script('(async()=>{'+test.code+'})()');
 const value=await Promise.race([script.runInContext(context,{timeout:250}),new Promise((_,reject)=>{const id=setTimeout(()=>reject(Error('timeout')),1000);id.unref()})]);
 const serialized=JSON.stringify(value);if(serialized===undefined) throw Error('unexpected undefined');
 assert.deepStrictEqual(JSON.parse(serialized),test.expected);
}
(async()=>{
 for(const row of sourceOrder){
 let d=JSON.parse(fs.readFileSync(path.join(source,'problems',row.slug+'.json'))); let f=d.entryFn,w=norm(d.summary||d.prompt),t=norm(d.title);
 if(!f||!d.prompt||!d.solutionCode||!Array.isArray(d.tests)||d.tests.length<2||seenFns.has(f)||seenTexts.has(w)||seenTexts.has(t)||seenCode.has(norm(d.solutionCode)))continue;
 if(['solve','runArr','transformStr','filterTarget','countTarget','sumTarget','transformObj','runMatrix'].includes(f))continue;
 if(/\b(?:require\s*\(|import\s|process\s*\.|fetch\s*\(|XMLHttpRequest|WebSocket|globalThis|child_process|eval\s*\(|Function\s*\(|document\.|window\.)/.test(d.solutionCode))continue;
 // select one canonical implementation per named function and exact solution; never replicate numbered variants.
 try {for(const t of d.tests)await run(d.solutionCode,t,f);}
 catch(e){failed.push({slug:row.slug,reason:String(e.message).slice(0,140)});continue;}
 seenFns.add(f);seenTexts.add(w);seenTexts.add(t);seenCode.add(norm(d.solutionCode));
 selected.push({slug:d.slug,title:d.title,difficulty:d.difficulty,tags:d.tags?.filter(x=>!['DSA','JavaScript'].includes(x))||[],prompt:d.prompt,examples:d.examples,constraints:d.constraints,entryFn:f,starterCode:d.starterCode,solutionCode:d.solutionCode,tests:d.tests});
 }
 fs.writeFileSync('exercises/catalog.json', JSON.stringify(selected,null,2)+'\n');
 fs.writeFileSync('exercises/import-report.json',JSON.stringify({selected:selected.length,excludedFailing:failed.length,failures:failed},null,2)+'\n');
 console.log('selected',selected.length,'failed',failed.length,'fixtures',selected.reduce((n,i)=>n+i.tests.length,0));
})().catch(e=>{console.error(e);process.exitCode=1});
