import assert from 'node:assert/strict';
import fs from 'node:fs';
function rows(file,columns,expected) {
 const all=fs.readFileSync(new URL('../content/bilingual/'+file+'.tsv',import.meta.url),'utf8').trim().split(/\r?\n/);
 assert.equal(all.length,expected,file+' bilingual count');
 const seen=new Set();
 return all.map((line,i)=>{
  const cells=line.split('|');
  assert.equal(cells.length,columns,file+' columns at '+(i+1));
  assert.equal(cells[0],String(i+1),file+' sequential ID');
  for(const value of cells.slice(1)){
   assert.ok(value.trim().length>=35,file+' substantive explanation '+(i+1));
   assert.ok(!/\b(?:TODO|TBD|translation pending)\b/i.test(value),file+' incomplete explanation '+(i+1));
   const norm=value.toLowerCase().replace(/[^a-z0-9]/g,'');
   assert.ok(!seen.has(norm),file+' duplicate explanation '+(i+1));
   seen.add(norm);
  }
  assert.ok(/\b(?:hai|hain|hota|hoti|hote|karo|karna|karte|karke|ke|ki|ka|ko|se|mein|par|aur|toh|nahi|wala|wali|wale|liye|jab|phir|jod|rakho|jaata|jaati)\b/i.test(cells.at(-1)),file+' Roman Hinglish marker '+(i+1));
  return cells.slice(1);
 });
}
export function attachBilingual(theory,outputs,tasks) {
 const tr=rows('theory',2,theory.length), or=rows('outputs',2,outputs.length), cr=rows('coding',3,tasks.length);
 theory.forEach((r,i)=>r.hinglish=tr[i][0]);
 outputs.forEach((r,i)=>r.hinglish=or[i][0]);
 tasks.forEach((r,i)=>{r.explanation=cr[i][0];r.hinglish=cr[i][1];});
 return {theory:theory.length,outputs:outputs.length,coding:tasks.length,total:theory.length+outputs.length+tasks.length};
}
export const englishAnswer=english=>'**English:** '+english;
export const hinglishAnswer=hinglish=>'**Hinglish:** '+hinglish;
export const bilingual=(english,hinglish,example='')=>[englishAnswer(english),example.trim(),hinglishAnswer(hinglish)].filter(Boolean).join('\n\n');
