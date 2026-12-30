import fs from 'node:fs';
import path from 'node:path';
import { blocks, verify } from './same-page.mjs';
import { readmeGroups, theoryChapter, codingChapterPath, codingChapter, codingId, codingExample, theoryExample, inlineCodingSet } from './readme-groups.mjs';
import { sampleIds } from './sample-ids.mjs';
import { attachBilingual, bilingual, englishAnswer, hinglishAnswer } from './bilingual.mjs';
import {fileURLToPath} from 'node:url';
import { attachDeepDives, expandedBilingual, workedCases } from './deep-dive.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
function write(f,data){const p=path.join(root,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,data.trimEnd()+'\n')}
const lines=f=>read(f).trim().split(/\r?\n/).filter(l=>l && !l.startsWith('#'));
const concepts=lines('content/core.tsv').map((x,i)=>{const [topic,level,q,answer]=x.split('|');return {id:'Q'+String(i+1).padStart(3,'0'),topic,level,q,answer}});
const outputs=lines('content/outputs.txt').map((x,i)=>{const [title,level,body,expected,explanation]=x.split('~!~');return {id:'O'+String(i+1).padStart(3,'0'),title,level,body:JSON.parse(body),expected,explanation}});
const tasks=JSON.parse(read('exercises/catalog.json'));
const languageCoverage=attachBilingual(concepts,outputs,tasks);
attachDeepDives(concepts,outputs);
const topics=[...new Set(concepts.map(c=>c.topic))];
const label=s=>s.replace(/^\d+-/,'').split('-').map(w=>w==='dom'?'DOM':w==='intl'?'Intl':w==='regexp'?'RegExp':w[0].toUpperCase()+w.slice(1)).join(' ');
const code='\x60\x60\x60';
function cell(s){return String(s).replaceAll('|','\\|').replaceAll('\n',' ')}
// Reuse the already validated tracing examples for matching concepts, without adding to item counts.

function relatedExample(r){
 const index=sampleIds[r.id];
 if(!index)return '';
 const e=outputs[index-1];
 return '\n\n**Runnable illustration — '+e.title+'**\n\n'+code+'js\n'+e.body+'\n'+code+'\n\n**Expected JSON:**\n\n'+code+'json\n'+e.expected+'\n'+code+'\n\n[Trace and bilingual reasoning](../output-prediction/README.md#'+e.id.toLowerCase()+')';
}
const counts=Object.fromEntries(['Beginner','Intermediate','Advanced'].map(level=>[level,concepts.filter(c=>c.level===level).length+outputs.filter(c=>c.level===level).length]));
const chapterTables={
 '01-language-fundamentals':'| Keyword | Scope | Hoisted | Reassign | Redeclare | TDZ |\n|---|---|---|---|---|---|\n| `var` | Function / Global | Yes (`undefined`) | Yes | Yes | No |\n| `let` | Block | Yes (uninitialized) | Yes | No | Yes |\n| `const` | Block | Yes (uninitialized) | No (binding) | No | Yes |',
 '02-type-conversion':'| Operator | Coercion | `NaN === NaN` | `+0 === -0` | Best Use |\n|---|---|---|---|---|\n| `==` | Yes (Abstract) | `false` | `true` | Rarely (`x == null`) |\n| `===` | No (Strict) | `false` | `true` | Default comparisons |\n| `Object.is` | No | `true` | `false` | Exact value identity |',
 '03-functions-closures':'| Method | Invocation | `this` Binding | Arguments |\n|---|---|---|---|\n| `fn.call(ctx, a, b)` | Immediate | `ctx` | Comma-separated |\n| `fn.apply(ctx, [a, b])` | Immediate | `ctx` | Array / Array-like |\n| `fn.bind(ctx, a)` | Returns new fn | Locked to `ctx` | Partially applied |',
 '04-objects-prototypes':'| Feature | Shallow Copy (`{...o}`) | `structuredClone(o)` | `JSON.parse(JSON.stringify(o))` |\n|---|---|---|---|\n| Nested objects | Shared reference | Deep cloned | Deep cloned |\n| `Date` / `Map` / `Set` | Reference | Preserved | Lost / stringified |\n| Cyclic refs | Works | Supported | Throws TypeError |',
 '06-arrays-collections':'| Structure | Key Types | Ordered | Size Check | GC Behavior |\n|---|---|---|---|---|\n| `Object` | String / Symbol | Mostly | `Object.keys(o).length` | Strong refs |\n| `Map` | Any value | Insertion order | `map.size` | Strong refs |\n| `WeakMap` | Objects / Symbols | Not iterable | None | Weakly held keys |',
 '09-promises-async':'| Combinator | Resolves When | Rejects When | Return Shape |\n|---|---|---|---|\n| `Promise.all` | All fulfill | First rejection | Array of values |\n| `Promise.allSettled` | All settle | Never | Array of `{status, value/reason}` |\n| `Promise.race` | First settles | First settles (if rejected) | First outcome |\n| `Promise.any` | First fulfills | All reject (`AggregateError`) | First fulfilled value |',
 '10-event-loop-concurrency':'| Queue | Priority | Examples |\n|---|---|---|\n| Call Stack | Immediate (Run-to-completion) | Sync function frames |\n| Microtask Queue | Drains completely after each task | `Promise.then`, `queueMicrotask`, `MutationObserver` |\n| Macrotask Queue | One task per loop tick | `setTimeout`, `setInterval`, I/O, UI events |',
 '11-modules-build-tooling':'| Feature | ES Modules (`import`) | CommonJS (`require`) |\n|---|---|---|\n| Loading | Static / Async | Synchronous / Dynamic |\n| Bindings | Live read-only | Value copy at load |\n| Top-level `await` | Supported | Not supported |',
 '14-dom-events':'| Pattern | Trigger Frequency | Typical Use Case |\n|---|---|---|\n| Debounce | After `N` ms of inactivity | Search autocomplete, resize end |\n| Throttle | At most once every `N` ms | Scroll progress, drag, analytics |',
 '15-network-browser-storage':'| Storage | Capacity | Lifetime | Sent on HTTP Requests? |\n|---|---|---|---|\n| `localStorage` | ~5–10 MB | Persists across restarts | No |\n| `sessionStorage` | ~5 MB | Current tab session | No |\n| `Cookie` | ~4 KB | `Expires` / `Max-Age` | Yes (matching domain/path) |\n| `IndexedDB` | Large (GBs) | Persistent | No |'
};
const chapterNote=t=>chapterTables[t]?'\n\n### Quick comparison cheat sheet\n\n'+chapterTables[t]:'';
for(const topic of topics){
 const rows=concepts.filter(r=>r.topic===topic);
 const intro='Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).'+chapterNote(topic);
 const toc=rows.map(r=>'- ['+r.id+' · '+r.q+'](#'+r.id.toLowerCase()+')').join('\n');
 const body=rows.map(r=>'## '+r.id+'\n\n**'+r.q+'**\n\nLevel: '+r.level+'\n\n<details><summary>Interview answer</summary>\n\n'+expandedBilingual(r.answer,r.hinglish,relatedExample(r),r.deepDive)+'\n\n</details>\n\n[Back to chapter](#'+topic.replace(/^\d+-/,'')+') · [All topics](../README.md#interview-theory)').join('\n\n---\n\n');
 write('questions/'+topic+'.md','# '+label(topic)+'\n\n'+intro+'\n\n'+toc+'\n\n'+body);
}
const outputsToc=outputs.map(r=>'| ['+r.id+'](#'+r.id.toLowerCase()+') | '+cell(r.title)+' | '+r.level+' |').join('\n');
const outputsBody=outputs.map(r=>'## '+r.id+'\n\n**'+r.title+'** · '+r.level+'\n\nWhat value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.\n\n<details><summary>Code, expected JSON result and reasoning</summary>\n\n'+expandedBilingual(r.explanation,r.hinglish,code+'js\n'+r.body+'\n'+code+'\n\n**Expected JSON:**\n\n'+code+'json\n'+r.expected+'\n'+code,r.deepDive)+'\n\n</details>\n\n[Back to list](#output-prediction)').join('\n\n---\n\n');
write('output-prediction/README.md','# Output prediction\n\n'+outputs.length+' standalone code tracing questions with explicit expected values; run them with the repo QA command.\n\n| ID | Topic | Level |\n|---|---|---|\n'+outputsToc+'\n\n'+outputsBody);
const difficulty={Easy:'Beginner',Medium:'Intermediate',Hard:'Advanced'};
const fixtureCount=tasks.reduce((n,t)=>n+t.tests.length,0);
const sorted=tasks.slice().sort((a,b)=>['Easy','Medium','Hard'].indexOf(a.difficulty)-['Easy','Medium','Hard'].indexOf(b.difficulty)||a.title.localeCompare(b.title,'en'));
const taskIndex=sorted.map(t=>'| ['+cell(t.title)+'](problems/'+t.slug+'.md) | '+(difficulty[t.difficulty]||t.difficulty)+' | '+cell((t.tags||[]).join(', '))+' | '+t.tests.length+' |').join('\n');
write('exercises/README.md','# Coding exercises\n\n'+tasks.length+' selected standalone JavaScript utility and algorithm implementations, adapted from Mohit Decodes Practice Lab, with starter code, sample solutions and '+fixtureCount+' automated fixture assertions. [Provenance and limitations](../SOURCES.md).\n\nThese are educational, bounded contracts—not certified general-purpose polyfills or production libraries. Assume trusted local fixture inputs only unless an exercise explicitly says otherwise. Do not use them for real credentials, private data, authentication, payments or untrusted inputs.\n\n| Exercise | Level | Topics | Tests |\n|---|---|---|---:|\n'+taskIndex);
for(const t of tasks){
 const examples=(t.examples||[]).map(e=>code+'js\n'+e.input+'\n'+code+'\n\nExpected output:\n\n'+code+'text\n'+String(e.output)+'\n'+code).join('\n\n');
 const fixture=t.tests.map(x=>'- **'+x.label+'**\n\n  '+code+'js\n'+x.code.split('\n').map(line=>'  '+line).join('\n')+'\n  '+code+'\n\n  Expected: `'+JSON.stringify(x.expected).replaceAll('`','\\`')+'`').join('\n\n');
 const constr=(t.constraints||[]).map(c=>'- '+c).join('\n');
 const doc='# '+t.title+'\n\n**Level:** '+(difficulty[t.difficulty]||t.difficulty)+' · **Topics:** '+(t.tags||[]).join(', ')+'\n\n## Task\n\n'+t.prompt+'\n\nWork against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.\n\n'+(constr?'## Scope\n\n'+constr+'\n\n':'')+'## Start\n\n1. Open [starter code](../starter/'+t.slug+'.cjs).\n2. Implement the exported function.\n3. Run `node scripts/check.mjs '+t.slug+' starter` from the repository root.\n4. Review the [sample solution](../solution/'+t.slug+'.cjs) and compare approaches.\n\n## Solution explained\n\n'+englishAnswer(t.explanation)+'\n\n'+(examples?'## Example\n\n'+examples+'\n\n':'')+'## Full sample solution\n\n'+code+'js\n'+t.solutionCode+'\n'+code+'\n\n## Fixture contract\n\n'+fixture+'\n\n'+hinglishAnswer(t.hinglish)+'\n\n## Follow-up\n\nExplain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.\n\n[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)';
 write('exercises/problems/'+t.slug+'.md',doc);write('exercises/starter/'+t.slug+'.cjs',t.starterCode);write('exercises/solution/'+t.slug+'.cjs',t.solutionCode);
}
const topicRows=topics.map(t=>'| ['+label(t)+'](questions/'+t+'.md) · [Deep dive]('+theoryChapter(t)+') | '+concepts.filter(r=>r.topic===t).length+' |').join('\n');
const total=concepts.length+outputs.length+tasks.length;
// Render manageable, expanded chapter READMEs; direct anchor links remain stable.
for(const topic of topics){
 const rows=concepts.filter(r=>r.topic===topic);
 const title=label(topic);
 const doc=['# '+title,'[All questions](../../../README.md#question-index) · [Original detailed chapter](../../../questions/'+topic+'.md)',...(chapterTables[topic]?['## Quick comparison cheat sheet',chapterTables[topic]]:[]),'## Questions',...rows.map(r=>'- ['+r.id+' · '+r.q+'](#'+r.id.toLowerCase()+')'),'## Answers',...rows.flatMap(r=>['### '+r.id,'**'+r.q+'**','Level: '+r.level,expandedBilingual(r.answer,r.hinglish,theoryExample(r,outputs),r.deepDive)])].join('\n\n');
 write(theoryChapter(topic),doc);
}
for(let start=0;start<tasks.length;start+=100){
 const list=tasks.slice(start,start+100).map((t,j)=>({t,id:codingId(start+j)}));
 const doc=['# Coding solutions · '+list[0].id+'–'+list.at(-1).id,'[All questions](../../../README.md#question-index) · [Exercise index](../../../exercises/README.md)','## Questions',...list.map(({t,id})=>'- ['+id+' · '+t.title+'](#'+id.toLowerCase()+')'),'## Answers',...list.flatMap(({t,id})=>['### '+id,'**'+t.title+'**',t.prompt,'Level: '+(difficulty[t.difficulty]||t.difficulty),bilingual(t.explanation,t.hinglish,codingExample(t)+'\n\n'+workedCases(t)+'\n\n[Problem, starter and full fixture contract](../../../exercises/problems/'+t.slug+'.md)')])].join('\n\n');
 write(codingChapterPath(start),doc);
}
const chapterIndex=['# Expanded code and diagram library','All '+concepts.length+' theory answers include original bilingual practical detail. Every coding chapter now contains the complete solution and all executable worked test cases with independently verified expected results. All '+outputs.length+' output questions include full snippets and extended reasoning in the [output prediction guide](../output-prediction/README.md).','[Main repository index](../README.md#question-index)','## Theory',...topics.map(t=>'- ['+label(t)+'](theory/'+t+'/README.md)'),'## Coding solutions',...Array.from({length:Math.ceil(tasks.length/100)},(_,i)=>'- ['+codingId(i*100)+'–'+codingId(Math.min(tasks.length-1,i*100+99))+'](coding/'+codingChapter(i*100)+'/README.md)')].join('\n\n');
write('readmes/README.md',chapterIndex);

const groups=readmeGroups(concepts,outputs,tasks,label);
const same=blocks(groups);
const readme=`# JavaScript Interview Questions & Coding Practice — 2027 Edition

<p align="center">
  <strong>Mohit Decodes · Free Coding for All</strong><br>
  Beginner to Advanced · JavaScript · ES2026 · Browser APIs · Async · DSA · Coding Exercises
</p>

[![Stars](https://img.shields.io/github/stars/mohitdjcet/Javascript-interview-questions?style=flat-square&color=f7df1e)](https://github.com/mohitdjcet/Javascript-interview-questions/stargazers)
[![Questions](https://img.shields.io/badge/Interview%20Q%26A-${total}-2563eb?style=flat-square)](#question-index)
[![Diagrams](https://img.shields.io/badge/Mermaid%20Diagrams-21-0d9488?style=flat-square)](#interview-theory)
[![Coding Labs](https://img.shields.io/badge/Tested%20Exercises-${tasks.length}-7c3aed?style=flat-square)](exercises/README.md)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20CC%20BY%204.0-16a34a?style=flat-square)](LICENSE.md)

[![Mohit Decodes YouTube channel](assets/mohit-decodes-youtube-banner.jpg)](https://www.youtube.com/@MohitDecodes)

> ⭐ **Star this repository** if it helps your frontend or full-stack interview preparation!

**${total.toLocaleString('en-US')} interview preparation items**: ${concepts.length} original theory answers + ${outputs.length} executable output-prediction questions + ${tasks.length} selected, tested coding exercises + **21 Mermaid architecture diagrams** + comparison cheat sheets.

Every English question includes English reasoning, relevant code/output, then Roman-script Hinglish. Educational interview preparation; no employer question claims.

## Learning resources

- [**Complete question and coding index — all ${total.toLocaleString('en-US')} items**](#question-index)
- [Theory chapters — ${concepts.length} questions](#interview-theory)
- [Expanded code & diagram library (all chapter READMEs)](readmes/README.md)
- [Output prediction — ${outputs.length} exercises](output-prediction/README.md)
- [Coding — ${tasks.length} challenges](exercises/README.md)
- [30-day interview plan](STUDY-PLAN.md)
- [Coverage, provenance and limitations](SOURCES.md)
- [Contribute a correction or original example](CONTRIBUTING.md) · [Good first issues](https://github.com/mohitdjcet/Javascript-interview-questions/labels/good%20first%20issue)

## Complete Mohit Decodes Interview & Live Projects Ecosystem

| Interview Q&A Guides | Live Interactive Projects (GitHub Pages) |
|---|---|
| [JavaScript (${total.toLocaleString('en-US')} Q&A)](https://github.com/mohitdjcet/Javascript-interview-questions) | [500 JavaScript Projects](https://mohitdjcet.github.io/500-javascript-projects/) |
| [React 19 (600 Q&A)](https://github.com/mohitdjcet/reactjs-Interview-questions) | [500 React Projects](https://mohitdjcet.github.io/500-react-projects/) |
| [React Native (550+ Q&A)](https://github.com/mohitdjcet/react-native-interview-questions) | [500 React Native Projects](https://mohitdjcet.github.io/500-react-native-projects/) |
| [Node.js (575 Q&A)](https://github.com/mohitdjcet/nodejs-Interview-questions) | [500 Python Projects](https://mohitdjcet.github.io/500-python-projects/) |
| [Python (572 Q&A)](https://github.com/mohitdjcet/python-interview-question) | [500 Angular Projects](https://mohitdjcet.github.io/500-angular-projects/) |
| [Java 25/27 (650 Q&A)](https://github.com/mohitdjcet/java-interview-question) | [Angular 22 (525 Q&A)](https://github.com/mohitdjcet/angular-interview-questions) |

## Interview theory

Chapter library: original bilingual use cases, pitfalls, output reasoning and 1,428 worked coding fixtures. This root includes compact answers, ${outputs.length} output snippets, ${Object.keys(sampleIds).length} tested theory illustrations, **21 interactive Mermaid diagrams** and ${inlineCodingSet(tasks).size} complete coding solutions inline. Coding items link to complete solutions, fixtures and starter files. Search with Ctrl/Cmd+F. Levels are study suggestions.

| Chapter | Questions |
|---|---:|
${topicRows}

${same.index}

Theory + output difficulty: ${counts.Beginner} beginner, ${counts.Intermediate} intermediate, ${counts.Advanced} advanced. Coding tasks have their own source difficulty labels and executable fixtures.

## What is current in this edition?

As of **29 December 2026**, the annual standard is [ECMAScript 2026 / ECMA-262 17th edition](https://ecma-international.org/publications-and-standards/standards/ecma-262/), published June 2026. [TC39's rolling draft](https://tc39.es/ecma262/) is a different, evolving document currently labeled ECMAScript 2027. Publication does not imply universal runtime support. See [official specification archive](https://tc39.es/ecma262/2026/) and [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide).

## Run and test locally

Use a supported Node.js LTS release (locally verified v24.15.0 and v26.13.0); no external npm dependencies. See [version and benchmark audit](AUDIT.md). Newer features are tested separately with \`npm run test:modern\` and unavailable APIs are reported explicitly.

\`\`\`bash
git clone https://github.com/mohitdjcet/Javascript-interview-questions.git
cd Javascript-interview-questions
npm test
\`\`\`

- The QA command checks uniqueness of IDs/questions, the authored output expectations and each selected coding solution against its fixture cases.
- Try a coding problem by editing its starter file; use the individual command documented on that problem.
- \`npm run build\` regenerates the Markdown from source content.
- Educational exercises have limited stated contracts; passing fixtures is not proof of exhaustive correctness or production security.

## Learn with Mohit

- [Mohit Decodes website](https://mohitdecodes.in/)
- [Free Practice Lab](https://practice.mohitdecodes.in/)
- [YouTube tutorials](https://www.youtube.com/@mohitdecodes)
- [Report a content correction](https://github.com/mohitdjcet/Javascript-interview-questions/issues/new)

## Licensing and attribution

See [LICENSE.md](LICENSE.md) and [SOURCES.md](SOURCES.md). Original educational explanations are offered under CC BY 4.0 and original authored example/tooling code under MIT. Adapted Practice Lab items are separately marked. No text, code or media from the benchmark README is reproduced.

Made for learners preparing for real development interviews. If you find a factual error, open a reproducible issue with an official reference and runtime version.

${same.answers}
`;
verify(readme,groups);
write('README.md',readme);
write('SOURCES.md',`# Sources, provenance and scope

- Original theory and independently authored output cases are newly organized for Mohit Decodes, using common language concepts. Technical reference sources: [ECMA-262 2026](https://tc39.es/ecma262/2026/), [TC39 draft and proposals](https://tc39.es/), [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript), [MDN Web APIs](https://developer.mozilla.org/en-US/docs/Web/API), [WHATWG DOM](https://dom.spec.whatwg.org/), [WHATWG Fetch](https://fetch.spec.whatwg.org/), [Node documentation](https://nodejs.org/docs/latest/api/), [OWASP cheat sheets](https://cheatsheetseries.owasp.org/).
- The selected coding collection is adapted from **Mohit Decodes Practice Lab**, [practice.mohitdecodes.in](https://practice.mohitdecodes.in/), originating in the author's repository production release (commit 0697d5d, author Mohit Kumar). Per-item source slugs appear in \`exercises/catalog.json\`. Public problem data only was used; no student records, private credentials, deployment configuration, paid PDF or private assessment data were included.
- Editorial audit selected one named implementation per task entry function, rejected numbered template variants and exact duplicate prompts/code, then removed confirmed semantic duplicates and unsafe/misleading examples. \`exercises/import-report.json\` records the initial fixture failures and editorial exclusions.
- Structural reference: [sudheerj/javascript-interview-questions](https://github.com/sudheerj/javascript-interview-questions) was consulted as a topic/organization benchmark only. The commonly taught language ideas and ordinary coding problems aren't claimed as original discoveries. Its specific wording, code, images and sponsorship material were not copied.
- Output cases express independent runnable scenarios; they are counted separately from theory and implementation challenges. No claim that every concept occurs only once across exercise formats.
- Tests cover published fixtures only. Implementations may deliberately simplify library behaviors; do not call them standards-conforming polyfills or production-ready libraries. Browser, accessibility, security and performance discussion answers are conceptual and not browser integration test results.

Verified reference edition: December 29, 2026. Runtime support evolves independently of standards. [Second-pass coverage, compatibility and regressions](AUDIT.md). Original bilingual explanations are maintained in the source content files.
`);
write('STUDY-PLAN.md',`# 30-day JavaScript interview sprint

| Days | Study | Practice |
|---|---|---|
| 1–3 | Chapters 1–2 | Predict coercion and scope cases; explain typeof and equality. |
| 4–6 | Chapters 3–4 | Implement curry, memoization, shallow copying, property descriptors; test edge cases. |
| 7–9 | Chapters 5–7 | Prototype delegation, class private state, arrays and numeric corner cases. |
| 10–12 | Chapters 8–9 | Unicode, regex, promises; practice retry and concurrency. |
| 13–15 | Chapters 10–12 | Event loops, modules, iterator lifecycles and async generators. |
| 16–18 | Chapters 13–15 | Dates, DOM, events, network and storage; draw data flow. |
| 19–21 | Chapters 16–18 | Security, performance and testing; build a correction checklist. |
| 22–24 | Chapters 19–21 | Design scenarios, version-aware modern APIs, review browser compatibility. |
| 25–27 | Coding index | Choose one array/string, graph/tree and dynamic-programming problem daily. |
| 28–30 | Mock interview | Explain two theory questions, predict one output and implement one task under time limit. Review failed tests. |

Keep a list of assumptions and unknowns, not only scores. Revisit incorrect answers without memorizing the output.
`);
console.log(JSON.stringify({rootInlineCoding:inlineCodingSet(tasks).size,concepts:concepts.length,outputs:outputs.length,coding:tasks.length,total,fixtureCount,languageCoverage}));
