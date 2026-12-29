import fs from 'node:fs';
import path from 'node:path';
import { blocks, verify } from './same-page.mjs';
import { readmeGroups } from './readme-groups.mjs';
import { attachBilingual, bilingual } from './bilingual.mjs';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
function write(f,data){const p=path.join(root,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,data.trimEnd()+'\n')}
const lines=f=>read(f).trim().split(/\r?\n/).filter(l=>l && !l.startsWith('#'));
const concepts=lines('content/core.tsv').map((x,i)=>{const [topic,level,q,answer]=x.split('|');return {id:'Q'+String(i+1).padStart(3,'0'),topic,level,q,answer}});
const outputs=lines('content/outputs.txt').map((x,i)=>{const [title,level,body,expected,explanation]=x.split('~!~');return {id:'O'+String(i+1).padStart(3,'0'),title,level,body,expected,explanation}});
const tasks=JSON.parse(read('exercises/catalog.json'));
const languageCoverage=attachBilingual(concepts,outputs,tasks);
const topics=[...new Set(concepts.map(c=>c.topic))];
const label=s=>s.replace(/^\d+-/,'').split('-').map(w=>w==='dom'?'DOM':w==='intl'?'Intl':w==='regexp'?'RegExp':w[0].toUpperCase()+w.slice(1)).join(' ');
const code='\x60\x60\x60';
function cell(s){return String(s).replaceAll('|','\\|').replaceAll('\n',' ')}
// Reuse the already validated tracing examples for matching concepts, without adding to item counts.
const sampleIds={Q007:27,Q009:36,Q010:123,Q014:123,Q021:3,Q022:47,Q023:46,Q024:46,Q032:50,Q033:16,Q036:54,Q037:54,Q040:48,Q042:16,Q043:49,Q047:51,Q052:34,Q056:39,Q060:38,Q062:42,Q063:41,Q072:40,Q079:22,Q080:22,Q083:23,Q086:27,Q088:25,Q089:26,Q091:28,Q092:77,Q093:21,Q094:24,Q105:29,Q109:30,Q110:31,Q116:7,Q119:12,Q122:4,Q124:5,Q125:6,Q127:7,Q128:8,Q130:2,Q131:2,Q133:13,Q134:14,Q135:10,Q137:16,Q139:17,Q145:18,Q148:74,Q149:73,Q151:57,Q153:52,Q154:52,Q155:50,Q157:53,Q160:55,Q163:56,Q166:57,Q168:58,Q169:58,Q171:59,Q176:64,Q177:65,Q179:61,Q180:62,Q186:63,Q187:60,Q191:83,Q192:84,Q193:85,Q194:86,Q196:88,Q197:89,Q198:92,Q199:90,Q200:93,Q202:94,Q204:95,Q216:97,Q219:98,Q251:78,Q253:78,Q254:80,Q256:79,Q258:81,Q262:82,Q264:70,Q266:71,Q268:72,Q275:67,Q276:68,Q277:69,Q279:124,Q310:103,Q311:104,Q313:101,Q314:100,Q333:105,Q423:106};
function relatedExample(r){
 const index=sampleIds[r.id];
 if(!index)return '';
 const e=outputs[index-1];
 return '\n\n**Runnable illustration — '+e.title+'**\n\n'+code+'js\n'+e.body+'\n'+code+'\n\n**Expected JSON:**\n\n'+code+'json\n'+e.expected+'\n'+code+'\n\n[Trace and bilingual reasoning](../output-prediction/README.md#'+e.id.toLowerCase()+')';
}
const counts=Object.fromEntries(['Beginner','Intermediate','Advanced'].map(level=>[level,concepts.filter(c=>c.level===level).length+outputs.filter(c=>c.level===level).length]));
for(const topic of topics){
 const rows=concepts.filter(r=>r.topic===topic);
 const intro='Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).';
 const toc=rows.map(r=>'- ['+r.id+' · '+r.q+'](#'+r.id.toLowerCase()+')').join('\n');
 const body=rows.map(r=>'## '+r.id+'\n\n**'+r.q+'**\n\nLevel: '+r.level+'\n\n<details><summary>Interview answer</summary>\n\n'+bilingual(r.answer,r.hinglish)+relatedExample(r)+'\n\n</details>\n\n[Back to chapter](#'+topic.replace(/^\d+-/,'')+') · [All topics](../README.md#interview-theory)').join('\n\n---\n\n');
 write('questions/'+topic+'.md','# '+label(topic)+'\n\n'+intro+'\n\n'+toc+'\n\n'+body);
}
const outputsToc=outputs.map(r=>'| ['+r.id+'](#'+r.id.toLowerCase()+') | '+cell(r.title)+' | '+r.level+' |').join('\n');
const outputsBody=outputs.map(r=>'## '+r.id+'\n\n**'+r.title+'** · '+r.level+'\n\nWhat value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.\n\n'+code+'js\n'+r.body+'\n'+code+'\n\n<details><summary>Expected JSON result and reasoning</summary>\n\n'+code+'json\n'+r.expected+'\n'+code+'\n\n'+bilingual(r.explanation,r.hinglish)+'\n\n</details>\n\n[Back to list](#output-prediction)').join('\n\n---\n\n');
write('output-prediction/README.md','# Output prediction\n\n'+outputs.length+' standalone code tracing questions with explicit expected values; run them with the repo QA command.\n\n| ID | Topic | Level |\n|---|---|---|\n'+outputsToc+'\n\n'+outputsBody);
const difficulty={Easy:'Beginner',Medium:'Intermediate',Hard:'Advanced'};
const fixtureCount=tasks.reduce((n,t)=>n+t.tests.length,0);
const sorted=tasks.slice().sort((a,b)=>['Easy','Medium','Hard'].indexOf(a.difficulty)-['Easy','Medium','Hard'].indexOf(b.difficulty)||a.title.localeCompare(b.title,'en'));
const taskIndex=sorted.map(t=>'| ['+cell(t.title)+'](problems/'+t.slug+'.md) | '+(difficulty[t.difficulty]||t.difficulty)+' | '+cell((t.tags||[]).join(', '))+' | '+t.tests.length+' |').join('\n');
write('exercises/README.md','# Coding exercises\n\n'+tasks.length+' selected standalone JavaScript utility and algorithm implementations, adapted from Mohit Decodes Practice Lab, with starter code, sample solutions and '+fixtureCount+' automated fixture assertions. [Provenance and limitations](../SOURCES.md).\n\nThese are educational, bounded contracts—not certified general-purpose polyfills or production libraries. Assume trusted local fixture inputs only unless an exercise explicitly says otherwise. Do not use them for real credentials, private data, authentication, payments or untrusted inputs.\n\n| Exercise | Level | Topics | Tests |\n|---|---|---|---:|\n'+taskIndex);
for(const t of tasks){
 const examples=(t.examples||[]).map(e=>code+'js\n'+e.input+'\n'+code+'\nExpected: '+code.replace('','','') /* replace below */).map((s,i)=>s.slice(0,s.indexOf('Expected:'))+'Expected output:\n\n'+code+'text\n'+String(t.examples[i].output)+'\n'+code).join('\n\n');
 const fixture=t.tests.map(x=>'- **'+x.label+'**\n\n  '+code+'js\n  '+x.code+'\n  '+code+'\n\n  Expected: `'+JSON.stringify(x.expected).replaceAll('`','\\`')+'`').join('\n\n');
 const constr=(t.constraints||[]).map(c=>'- '+c).join('\n');
 const doc='# '+t.title+'\n\n**Level:** '+(difficulty[t.difficulty]||t.difficulty)+' · **Topics:** '+(t.tags||[]).join(', ')+'\n\n## Task\n\n'+t.prompt+'\n\nWork against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.\n\n'+(constr?'## Scope\n\n'+constr+'\n\n':'')+(examples?'## Example\n\n'+examples+'\n\n':'')+'## Start\n\n1. Open [starter code](../starter/'+t.slug+'.cjs).\n2. Implement the exported function.\n3. Run `node scripts/check.mjs '+t.slug+' starter` from the repository root.\n4. Review the [sample solution](../solution/'+t.slug+'.cjs) and compare approaches.\n\n## Solution explained\n\n'+bilingual(t.explanation,t.hinglish)+'\n\n## Full sample solution\n\n'+code+'js\n'+t.solutionCode+'\n'+code+'\n\n## Fixture contract\n\n'+fixture+'\n\n## Follow-up\n\nExplain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.\n\n[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)';
 write('exercises/problems/'+t.slug+'.md',doc);write('exercises/starter/'+t.slug+'.cjs',t.starterCode);write('exercises/solution/'+t.slug+'.cjs',t.solutionCode);
}
const topicRows=topics.map(t=>'| ['+label(t)+'](questions/'+t+'.md) | '+concepts.filter(r=>r.topic===t).length+' |').join('\n');
const total=concepts.length+outputs.length+tasks.length;
const groups=readmeGroups(concepts,outputs,tasks,label);
const same=blocks(groups);
const readme=`# JavaScript Interview Questions & Coding Practice — 2027 Edition

<p align="center">
  <strong>Mohit Decodes · Free Coding for All</strong><br>
  Beginner to Advanced · JavaScript · Browser APIs · Async · DSA
</p>

**${total.toLocaleString('en-US')} interview preparation items**: ${concepts.length} original theory answers + ${outputs.length} executable output-prediction questions + ${tasks.length} selected, tested coding exercises. No repeated numeric variants counted as separate questions by the exercise importer.

Every item includes independent **English + Roman-script Hinglish** explanations. Questions remain in English. Use this repository as a searchable reference and a practical study companion. These are educational interview-style questions, not verified questions from any specific employer.

## Learning resources

- [**Complete question and coding index — all ${total.toLocaleString('en-US')} items**](#question-index)
- [Theory chapters — ${concepts.length} questions](#interview-theory)
- [Output prediction — ${outputs.length} exercises](output-prediction/README.md)
- [Coding — ${tasks.length} challenges](exercises/README.md)
- [30-day interview plan](STUDY-PLAN.md)
- [Coverage, provenance and limitations](SOURCES.md)
- [Contribution guidelines](CONTRIBUTING.md)

## More Mohit Decodes interview guides

[React](https://github.com/mohitdjcet/reactjs-Interview-questions) · [Node.js](https://github.com/mohitdjcet/nodejs-Interview-questions) · [Java](https://github.com/mohitdjcet/java-interview-question) · [Python](https://github.com/mohitdjcet/python-interview-question) · [Angular](https://github.com/mohitdjcet/angular-interview-questions)

## Interview theory

Detailed chapter answers are expandable. This README contains both explanations for every item and runnable snippets for output prediction. Coding items link directly to complete bilingual walkthroughs, source code, examples, starter files and test cases. This keeps navigation and GitHub rendering compact without losing the implementation. Use Ctrl/Cmd+F to search. Level is a study suggestion, not a formal assessment.

| Chapter | Questions |
|---|---:|
${topicRows}

${same.index}

Theory + output difficulty: ${counts.Beginner} beginner, ${counts.Intermediate} intermediate, ${counts.Advanced} advanced. Coding tasks have their own source difficulty labels and executable fixtures.

## What is current in this edition?

The annual standard checked on **29 December 2026** is [ECMAScript 2026 / ECMA-262 17th edition](https://ecma-international.org/publications-and-standards/standards/ecma-262/), published June 2026. [TC39's rolling draft](https://tc39.es/ecma262/) is a different, evolving document currently labeled ECMAScript 2027. A standard's publication does not imply universal runtime support. New methods and syntax are discussed with support caveats. See [official specification archive](https://tc39.es/ecma262/2026/) and [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide).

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
console.log(JSON.stringify({concepts:concepts.length,outputs:outputs.length,coding:tasks.length,total,fixtureCount,languageCoverage}));
