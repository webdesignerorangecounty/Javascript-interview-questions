/** Complete same-page Markdown index; native GitHub heading anchors avoid ad hoc HTML IDs. */
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const MAX_BYTES=500*1024;
const indexStart='<!-- SAME-PAGE:INDEX:START -->', indexEnd='<!-- SAME-PAGE:INDEX:END -->';
const answersStart='<!-- SAME-PAGE:ANSWERS:START -->', answersEnd='<!-- SAME-PAGE:ANSWERS:END -->';
const label=s=>String(s).replaceAll('[','\\[').replaceAll(']','\\]').replaceAll('\n',' ');
export function blocks(groups){
  const rows=groups.flatMap(g=>g.rows); const ids=rows.map(r=>r.id.toLowerCase());
  if(new Set(ids).size!==ids.length||!ids.every(v=>/^[a-z]\d{3,}$/.test(v)))throw new Error('Nonunique or invalid question IDs');
  const index=[indexStart,'## Question index','',`**${rows.length.toLocaleString('en-US')} questions and practice items** · Select any question below to jump directly to its visible answer **on this README page**.`,'','[Jump to the answers section](#answers-on-this-page)',''];
  const answers=[answersStart,'## Answers on this page','','English and Hinglish explanations are expanded for direct navigation. Code examples are embedded wherever the root file has space. Every coding question links to a rendered section containing its complete inline solution, explanation and fixture links.','','[↑ Index](#question-index)',''];
  groups.forEach((group,i)=>{
    const number=String(i+1).padStart(2,'0');
    index.push(`### ${number}. ${group.title}`,'');
    answers.push(`## Answers · ${number}. ${group.title}`,'','[↑ Index](#question-index)','');
    for(const r of group.rows){
      index.push(`- [${r.id.toUpperCase()}. ${label(r.question)}](#${r.id.toLowerCase()})`);
      answers.push(`### ${r.id.toUpperCase()}`,'',`**${r.question}**`,'',r.body.trim(),'');
    }
    index.push('');
  });
  return {index:[...index,indexEnd].join('\n'),answers:[...answers,answersEnd].join('\n')};
}
export function verify(readme,groups){
  const rows=groups.flatMap(g=>g.rows); const ids=rows.map(r=>r.id.toLowerCase());
  if(Buffer.byteLength(readme,'utf8')>=MAX_BYTES)throw new Error('README exceeds GitHub display limit');
  const index=readme.split(indexStart)[1]?.split(indexEnd)[0]??'';
  const answers=readme.split(answersStart)[1]?.split(answersEnd)[0]??'';
  const links=[...index.matchAll(/\]\(#([a-z]\d{3,})\)/g)].map(m=>m[1]);
  const headings=[...answers.matchAll(/^### ([A-Z]\d{3,})$/gm)].map(m=>m[1].toLowerCase());
  if(JSON.stringify(ids)!==JSON.stringify(links)||JSON.stringify(ids)!==JSON.stringify(headings))throw new Error('Missing, duplicate or reordered question links/headings');
  if((answers.match(/\*\*English:\*\*/g)||[]).length!==rows.length||(answers.match(/\*\*Hinglish:\*\*/g)||[]).length!==rows.length)throw new Error('Bilingual answer coverage mismatch');
  if(answers.includes('<details>')||answers.includes('<summary>'))throw new Error('Answer disclosure not allowed');
  if(answers.split('[↑ Index](#question-index)').length!==groups.length+2)throw new Error('Missing back-to-index link');
  for(const r of rows){
    if(!answers.includes(`### ${r.id.toUpperCase()}\n\n**${r.question}**\n\n${r.body.trim()}`))throw new Error('Incomplete answer '+r.id);
    const english=r.body.indexOf('**English:**'), hinglish=r.body.indexOf('**Hinglish:**');
    if(english!==0||hinglish<=english||r.body.slice(hinglish).includes('```')||r.body.slice(hinglish).includes('](exercises/problems/')||r.body.slice(hinglish).includes('](questions/')||r.body.slice(hinglish).includes('](readmes/'))throw new Error('Answer order '+r.id);
  }
  for(const link of answers.matchAll(/\]\(((?:exercises\/problems\/|readmes\/)[^)\s#]+\.md)(?:#[^)]+)?\)/g)){
    if(!existsSync(fileURLToPath(new URL('../'+link[1],import.meta.url))))throw new Error('Missing coding exercise:'+link[1]);
  }
  return rows.length;
}
