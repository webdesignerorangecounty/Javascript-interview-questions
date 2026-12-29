/** Portable, feature-detected examples of newer APIs. Missing capabilities are reported, never claimed as passing. */
import assert from 'node:assert/strict';
import vm from 'node:vm';
const result={runtime:process.version,passed:[],unavailable:[]};
async function check(label,supported,fn){
  if(!supported){result.unavailable.push(label);return;}
  await fn();result.passed.push(label);
}
await check('Math.sumPrecise',typeof Math.sumPrecise==='function',()=>{
  assert.equal(Math.sumPrecise([1e20,1,-1e20]),1);
  assert.ok(Object.is(Math.sumPrecise([]),-0));
});
await check('Iterator.concat',typeof globalThis.Iterator?.concat==='function',()=>{
  assert.deepEqual(Array.from(Iterator.concat([1,2],new Set([3]))),[1,2,3]);
});
await check('Error.isError',typeof Error.isError==='function',()=>{
  assert.equal(Error.isError(vm.runInNewContext('new Error("test")')),true);
  assert.equal(Error.isError(Object.create(Error.prototype)),false);
});
await check('Map.getOrInsert',typeof Map.prototype.getOrInsert==='function',()=>{
  const m=new Map([['a',undefined]]);
  assert.equal(m.getOrInsert('a',5),undefined);
  assert.equal(m.getOrInsert('b',5),5);
});
await check('Map.getOrInsertComputed',typeof Map.prototype.getOrInsertComputed==='function',()=>{
  const m=new Map([['a',3]]);let calls=0;
  assert.equal(m.getOrInsertComputed('a',()=>++calls),3);
  assert.equal(calls,0);
  assert.equal(m.getOrInsertComputed('b',()=>++calls),1);
});
await check('WeakMap.getOrInsertComputed',typeof WeakMap.prototype.getOrInsertComputed==='function',()=>{
  const w=new WeakMap(),key={};let calls=0;
  assert.equal(w.getOrInsertComputed(key,()=>++calls),1);
  assert.equal(w.getOrInsertComputed(key,()=>++calls),1);
});
const hasSource=JSON.parse('1',(_k,_v,ctx)=>ctx?.source)==='1';
await check('JSON.parse reviver source',hasSource,()=>{
  assert.equal(JSON.parse('9007199254740993',(_k,_v,ctx)=>BigInt(ctx.source)),9007199254740993n);
});
await check('JSON.rawJSON',typeof JSON.rawJSON==='function',()=>{
  assert.equal(JSON.stringify({x:JSON.rawJSON('9007199254740993')}),'{"x":9007199254740993}');
});
await check('Float16Array',typeof globalThis.Float16Array==='function',()=>{
  assert.equal(new Float16Array([1.00001])[0],1);
  assert.equal(Math.f16round(1.00001),1);
});
const hasModifiers=(()=>{try{return new RegExp('(?i:a)b').test('Ab');}catch{return false;}})();
await check('RegExp modifier groups',hasModifiers,()=>{
  assert.equal(new RegExp('(?i:a)b').test('AB'),false);
});
await check('Temporal',typeof globalThis.Temporal?.PlainDate==='function',()=>{
  assert.equal(Temporal.PlainDate.from('2026-12-31').add({days:1}).toString(),'2027-01-01');
});
await check('Array.fromAsync',typeof Array.fromAsync==='function',async()=>{
  async function* read(){yield 2;yield 3;}
  assert.deepEqual(await Array.fromAsync(read(),x=>x*2),[4,6]);
});
await check('Uint8Array hex/base64',typeof Uint8Array.fromHex==='function'&&typeof Uint8Array.prototype.toBase64==='function',()=>{
  assert.equal(Uint8Array.fromHex('4869').toBase64(),'SGk=');
});
console.log(JSON.stringify(result,null,2));
