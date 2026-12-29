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
 Q001:'flowchart LR\n  A["ECMAScript Spec (ECMA-262)"] --> B["JS Engine (V8 / SpiderMonkey / JSC)"]\n  B --> C["Host Environment (Browser / Node.js)"]\n  C --> D["Host APIs (DOM, Fetch, Timers, fs)"]',
 Q031:'flowchart TD\n  A["a === b"] --> B{"Same Type?"}\n  B -- "No" --> C["false (no coercion)"]\n  B -- "Yes" --> D{"Primitives?"}\n  D -- "Yes (NaN !== NaN, +0 === -0)" --> E["Compare Value"]\n  D -- "Objects" --> F["Compare Reference"]\n  G["a == b"] --> H["Abstract Equality (Coercion)"]',
 Q052:'flowchart LR\n  A["factory() runs: count = 0"] --> B["Returns increment()"]\n  B --> C["factory frame pops"]\n  C --> D["Closure retains LexicalEnv (count)"]\n  D --> E["increment() -> 1 -> 2"]',
 Q077:'flowchart LR\n  A["Lookup obj.key"] --> B{"Own Property?"}\n  B -- "Yes" --> C["Return Descriptor"]\n  B -- "No" --> D["Walk [[Prototype]]"]\n  D --> E{"Found or null?"}\n  E -- "Found" --> C\n  E -- "null" --> F["undefined"]',
 Q101:'flowchart TD\n  A["class Dog extends Animal"] --> B["Dog.prototype.[[Prototype]] -> Animal.prototype"]\n  A --> C["Dog.[[Prototype]] -> Animal (static inheritance)"]\n  B --> D["new Dog() -> instance.[[Prototype]] -> Dog.prototype"]',
 Q116:'flowchart LR\n  A["Array [a, b, c, d]"] --> B["slice(1, 3) -> Non-mutating [b, c]"]\n  A --> C["splice(1, 2, x) -> Mutates original to [a, x, d]"]',
 Q151:'flowchart LR\n  A["0.1 + 0.2 in IEEE-754 Binary64"] --> B["Binary rounding approximation"]\n  B --> C["0.30000000000000004"]\n  C --> D["Fix: Number.EPSILON or integer cents / BigInt"]',
 Q167:'flowchart LR\n  A["let s = \'hello\'"] --> B["s[0] = \'H\' (ignored / TypeError in strict)"]\n  B --> C["Strings are immutable UTF-16 sequences"]\n  C --> D["s.toUpperCase() creates new string"]',
 Q189:'stateDiagram-v2\n  [*] --> Pending\n  Pending --> Fulfilled: resolve(value)\n  Pending --> Rejected: reject(reason)\n  Fulfilled --> [*]: immutable settled\n  Rejected --> [*]: immutable settled',
 Q214:'flowchart TD\n  A["Task Queue (Timers, I/O, UI)"] --> B["JS Call Stack"]\n  B -- "Stack Empty" --> C["Microtask Queue (Promises, queueMicrotask)"]\n  C -- "Drain All Microtasks" --> D["requestAnimationFrame / Paint"]\n  D --> A',
 Q232:'flowchart LR\n  A["ES Module (import/export)"] --> B["Static Parse & Dependency Graph"]\n  B --> C["Live Read-Only Bindings"]\n  C --> D["Tree-Shaking & Top-Level Await"]',
 Q250:'flowchart LR\n  A["Iterable [Symbol.iterator]()"] --> B["Iterator Object"]\n  B --> C["next() -> { value, done }"]\n  C -- "done: false" --> C\n  C -- "done: true" --> D["Loop / Spread Stops"]',
 Q264:'flowchart LR\n  A["Date(ms since 1970-01-01 UTC)"] --> B["Internal UTC Epoch Number"]\n  B --> C["toISOString() -> UTC"]\n  B --> D["toLocaleString() / Intl -> Local TZ"]',
 Q280:'flowchart TD\n  A["Event Capture Phase (Window -> Target)"] --> B["Target Phase (e.target)"]\n  B --> C["Bubble Phase (Target -> Window)"]\n  C --> D["Event Delegation on Parent Container"]',
 Q309:'flowchart LR\n  A["fetch(url, { signal })"] --> B{"Network Error / Abort?"}\n  B -- "Yes" --> C["Promise Rejects"]\n  B -- "HTTP 200 or 404/500" --> D["Promise Resolves with Response"]\n  D --> E["Check response.ok before response.json()"]',
 Q335:'flowchart TD\n  A["Origin = Scheme + Host + Port"] --> B{"Same Origin?"}\n  B -- "Yes" --> C["DOM / Storage / Response Allowed"]\n  B -- "No" --> D["Blocked unless Server Sends CORS Headers"]',
 Q355:'flowchart LR\n  A["GC Roots (Globals, Stack, Closures)"] --> B["Mark Reachable Objects"]\n  B --> C["Sweep Unreachable & Cycles"]\n  C --> D["WeakMap / WeakRef Do Not Retain Keys"]',
 Q373:'flowchart LR\n  A["Arrange (Setup & Mocks)"] --> B["Act (Invoke Unit)"]\n  B --> C["Assert (Verify Output & Contracts)"]\n  C --> D["Teardown (Restore Timers / Spies)"]',
 Q392:'flowchart LR\n  A["Idle State"] -- "SUBMIT" --> B["Loading State"]\n  B -- "SUCCESS" --> C["Resolved State"]\n  B -- "ERROR" --> D["Error State"]\n  D -- "RETRY" --> B',
 Q412:'flowchart LR\n  A["Stage 0–2 Proposals (TC39)"] --> B["Stage 3 Candidate"]\n  B --> C["Stage 4 Finished (ES2026 Snapshot)"]\n  C --> D["Browser & Node Runtime Adoption"]',
 Q437:'flowchart TD\n  A["Click Button"] --> B["Listener 1 on Button"]\n  B -- "stopPropagation()" --> C["Parent Listener Skipped"]\n  B -- "Still Runs" --> D["Listener 2 on Same Button"]\n  B -- "stopImmediatePropagation()" --> E["Listener 2 Skipped"]'
};
export function diagramFor(id){
 return diagrams[id]?'**Concept diagram**\n\n'+safeFence('mermaid',diagrams[id]):'';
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
 let budget=14000;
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
