# Output prediction

125 standalone code tracing questions with explicit expected values; run them with the repo QA command.

| ID | Topic | Level |
|---|---|---|
| [O001](#o001) | Default only for undefined | Beginner |
| [O002](#o002) | Sparse array membership | Intermediate |
| [O003](#o003) | Array reference replacement | Beginner |
| [O004](#o004) | Numeric string sorting | Beginner |
| [O005](#o005) | Stable order under equal comparison | Intermediate |
| [O006](#o006) | Sort copy mutation check | Intermediate |
| [O007](#o007) | Remove versus copied splice | Intermediate |
| [O008](#o008) | Negative with index | Intermediate |
| [O009](#o009) | Array flattening depth | Beginner |
| [O010](#o010) | FlatMap with missing items | Intermediate |
| [O011](#o011) | Reduce initial accumulator | Beginner |
| [O012](#o012) | Reduce sparse array without initial | Intermediate |
| [O013](#o013) | Array.from map callback | Beginner |
| [O014](#o014) | Array constructor versus of | Beginner |
| [O015](#o015) | Map's NaN key equality | Intermediate |
| [O016](#o016) | Set objects and primitive identities | Intermediate |
| [O017](#o017) | Map reinsertion order | Intermediate |
| [O018](#o018) | GroupBy key coercion | Intermediate |
| [O019](#o019) | Map.groupBy identity | Intermediate |
| [O020](#o020) | Set operations without mutation | Intermediate |
| [O021](#o021) | Object integer-like key ordering | Intermediate |
| [O022](#o022) | Own keys versus inherited keys | Intermediate |
| [O023](#o023) | Object property descriptor flags | Intermediate |
| [O024](#o024) | Symbol property enumeration | Intermediate |
| [O025](#o025) | Assign invokes a setter | Intermediate |
| [O026](#o026) | Spread converts getter to data property | Intermediate |
| [O027](#o027) | Freeze shallow mutation | Beginner |
| [O028](#o028) | Structured graph clone | Intermediate |
| [O029](#o029) | Private fields inherited methods | Intermediate |
| [O030](#o030) | Static field initialization count | Intermediate |
| [O031](#o031) | Subclass method receiver | Advanced |
| [O032](#o032) | Constructor return overrides instance | Intermediate |
| [O033](#o033) | Bound constructor ignores bound receiver | Advanced |
| [O034](#o034) | Closure per factory | Beginner |
| [O035](#o035) | Shared outer binding | Intermediate |
| [O036](#o036) | Loop lexical bindings | Intermediate |
| [O037](#o037) | Named function expression recursion | Intermediate |
| [O038](#o038) | Bound arguments precedence | Intermediate |
| [O039](#o039) | Arrow call receiver ignored | Intermediate |
| [O040](#o040) | Rest parameter length | Intermediate |
| [O041](#o041) | Default parameter environment | Advanced |
| [O042](#o042) | Destructuring lazy default | Intermediate |
| [O043](#o043) | Object rest drops specified keys | Beginner |
| [O044](#o044) | Rest and spread iteration | Intermediate |
| [O045](#o045) | Nullish assignment lazy evaluation | Intermediate |
| [O046](#o046) | Short-circuit with truthy data | Beginner |
| [O047](#o047) | Optional chaining side effects | Intermediate |
| [O048](#o048) | Object string coercion hint | Advanced |
| [O049](#o049) | Loose equality empty string | Intermediate |
| [O050](#o050) | Object.is signed zero | Intermediate |
| [O051](#o051) | Boolean object truthiness | Intermediate |
| [O052](#o052) | Safe integer boundary | Intermediate |
| [O053](#o053) | BigInt quotient and remainder | Intermediate |
| [O054](#o054) | Number conversion selection | Intermediate |
| [O055](#o055) | Signed modulo correction | Intermediate |
| [O056](#o056) | Unsigned shift | Intermediate |
| [O057](#o057) | Floating rounding formatting | Beginner |
| [O058](#o058) | UTF-16 versus code points | Intermediate |
| [O059](#o059) | Canonical Unicode forms | Intermediate |
| [O060](#o060) | Well-formed string repair | Intermediate |
| [O061](#o061) | Global regex state | Intermediate |
| [O062](#o062) | Sticky regex position | Intermediate |
| [O063](#o063) | Regex match indices | Intermediate |
| [O064](#o064) | String replacement callback | Beginner |
| [O065](#o065) | String split limit | Beginner |
| [O066](#o066) | Intl grapheme clusters | Intermediate |
| [O067](#o067) | JSON omission and array nulls | Intermediate |
| [O068](#o068) | JSON replacer omit key | Intermediate |
| [O069](#o069) | JSON reviver removes field | Intermediate |
| [O070](#o070) | JSON date conversion | Intermediate |
| [O071](#o071) | UTC calendar rollover | Intermediate |
| [O072](#o072) | Invalid Date detection | Beginner |
| [O073](#o073) | Typed array wrap and clamp | Intermediate |
| [O074](#o074) | DataView endian reading | Intermediate |
| [O075](#o075) | Typed array view shares buffer | Intermediate |
| [O076](#o076) | Typed array slice copies | Intermediate |
| [O077](#o077) | ArrayBuffer transfer detaches | Advanced |
| [O078](#o078) | Generator receive value | Intermediate |
| [O079](#o079) | Iterator close via break | Advanced |
| [O080](#o080) | Generator delegation result | Intermediate |
| [O081](#o081) | Iterator laziness | Advanced |
| [O082](#o082) | Async iterator sequence | Intermediate |
| [O083](#o083) | Promise executor scheduling | Intermediate |
| [O084](#o084) | Promise continuation return | Beginner |
| [O085](#o085) | Recovering from rejected promise | Intermediate |
| [O086](#o086) | Finally preserving result | Intermediate |
| [O087](#o087) | Finally changing failure | Intermediate |
| [O088](#o088) | All result input order | Intermediate |
| [O089](#o089) | AllSettled records | Intermediate |
| [O090](#o090) | Any tolerates early rejection | Intermediate |
| [O091](#o091) | Any empty aggregate | Advanced |
| [O092](#o092) | Race's empty pending status | Intermediate |
| [O093](#o093) | External resolver once only | Intermediate |
| [O094](#o094) | Async returning promise identity | Intermediate |
| [O095](#o095) | Await in try catches rejection | Intermediate |
| [O096](#o096) | No await bypasses local catch | Advanced |
| [O097](#o097) | Microtask queued during reaction | Advanced |
| [O098](#o098) | Timer versus microtask | Intermediate |
| [O099](#o099) | Abort reason state | Intermediate |
| [O100](#o100) | URL relative resolution | Beginner |
| [O101](#o101) | Repeated query values | Intermediate |
| [O102](#o102) | URLSearchParams space encoding | Intermediate |
| [O103](#o103) | Response status handling | Intermediate |
| [O104](#o104) | Response body consumed | Intermediate |
| [O105](#o105) | TextDecoder split UTF-8 | Intermediate |
| [O106](#o106) | Error cause chain | Intermediate |
| [O107](#o107) | Optional catch binding | Beginner |
| [O108](#o108) | Try return overridden by finally | Advanced |
| [O109](#o109) | Reflect.set readonly failure | Intermediate |
| [O110](#o110) | Proxy receiver preservation | Advanced |
| [O111](#o111) | Revocable proxy state | Intermediate |
| [O112](#o112) | Symbol registry identity | Intermediate |
| [O113](#o113) | Symbol.iterator custom object | Intermediate |
| [O114](#o114) | Symbol.hasInstance custom semantics | Advanced |
| [O115](#o115) | WeakMap object identity | Intermediate |
| [O116](#o116) | Destructuring swap | Beginner |
| [O117](#o117) | Computed property with missing key | Intermediate |
| [O118](#o118) | NaN sorting comparator pitfall | Intermediate |
| [O119](#o119) | Delete object versus prototype | Intermediate |
| [O120](#o120) | Freeze failure in strict code | Intermediate |
| [O121](#o121) | Map callback parseInt radix trap | Intermediate |
| [O122](#o122) | Function declaration duplicate in body | Intermediate |
| [O123](#o123) | TDZ under typeof | Intermediate |
| [O124](#o124) | JSON circular throw | Intermediate |
| [O125](#o125) | Number.isInteger precision caveat | Advanced |

## O001

**Default only for undefined** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const choose=(x=7)=>x; return [choose(),choose(null),choose(0)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[7,null,0]
```

The default is applied only to undefined, not all falsy or null values.

</details>

[Back to list](#output-prediction)

---

## O002

**Sparse array membership** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const arr=[,9]; return [Object.hasOwn(arr,0),0 in arr,arr.includes(undefined),arr.indexOf(undefined)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,false,true,-1]
```

A hole is absent; includes reads it as undefined, whereas indexOf skips absent elements.

</details>

[Back to list](#output-prediction)

---

## O003

**Array reference replacement** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=[{n:5}]; const b=[...a]; b[0].n=8; b.push({n:2}); return [a[0].n,a.length,b.length];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[8,1,2]
```

Spread copies the containing array, not nested objects.

</details>

[Back to list](#output-prediction)

---

## O004

**Numeric string sorting** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [22,3,12,1].sort();
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,12,22,3]
```

Default sort compares the string representations lexicographically.

</details>

[Back to list](#output-prediction)

---

## O005

**Stable order under equal comparison** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const rows=[{k:2,id:'a'},{k:1,id:'b'},{k:2,id:'c'}]; return rows.sort((a,b)=>a.k-b.k).map(r=>r.id);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["b","a","c"]
```

Modern stable sort preserves relative order for equal comparator keys.

</details>

[Back to list](#output-prediction)

---

## O006

**Sort copy mutation check** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=[4,1,3]; const b=a.toSorted((x,y)=>x-y); return [a,b];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[[4,1,3],[1,3,4]]
```

ToSorted sorts a copy; the receiver remains unchanged.

</details>

[Back to list](#output-prediction)

---

## O007

**Remove versus copied splice** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=['a','b','c']; const b=a.toSpliced(1,1,'x','y'); return [a,b];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[["a","b","c"],["a","x","y","c"]]
```

ToSpliced returns the updated array instead of mutating the input.

</details>

[Back to list](#output-prediction)

---

## O008

**Negative with index** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=[7,8,9]; return [a.with(-2,5),a];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[[7,5,9],[7,8,9]]
```

A negative index counts from the end; with returns a fresh copy.

</details>

[Back to list](#output-prediction)

---

## O009

**Array flattening depth** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [1,[2,[3,[4]]]].flat(2);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,2,3,[4]]
```

Depth 2 removes at most two layers of nested arrays.

</details>

[Back to list](#output-prediction)

---

## O010

**FlatMap with missing items** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [2,3,4].flatMap(n=>n%2?[n,n*10]:[]);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[3,30]
```

Returning an empty array removes an item; one-element or multi-element arrays emit results.

</details>

[Back to list](#output-prediction)

---

## O011

**Reduce initial accumulator** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [2,3,5].reduce((acc,n)=>acc+n,10);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
20
```

The initial accumulator participates before the first element.

</details>

[Back to list](#output-prediction)

---

## O012

**Reduce sparse array without initial** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [,5,,2].reduce((a,b)=>a-b);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
3
```

Reduce chooses the first present element as its accumulator, then skips holes.

</details>

[Back to list](#output-prediction)

---

## O013

**Array.from map callback** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return Array.from({length:4},(_,i)=>2*i+1);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,3,5,7]
```

Array.from reads the array-like length and invokes the mapper for successive indices.

</details>

[Back to list](#output-prediction)

---

## O014

**Array constructor versus of** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [new Array(4).length,Array.of(4).length,Object.hasOwn(new Array(4),0)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[4,1,false]
```

A single numeric Array constructor argument establishes length, not an element.

</details>

[Back to list](#output-prediction)

---

## O015

**Map's NaN key equality** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const m=new Map([[NaN,'first']]); m.set(Number('x'),'updated'); return [m.size,m.get(NaN)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,"updated"]
```

Map matches both NaN values using SameValueZero.

</details>

[Back to list](#output-prediction)

---

## O016

**Set objects and primitive identities** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a={n:1}, b={n:1}; return [new Set([a,b,a]).size,new Set([+0,-0,NaN,NaN]).size];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[2,2]
```

Object keys use identity, while signed zeros and NaN follow SameValueZero.

</details>

[Back to list](#output-prediction)

---

## O017

**Map reinsertion order** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const m=new Map([['p',1],['q',2]]); m.set('p',3); m.delete('p'); m.set('p',4); return [...m];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[["q",2],["p",4]]
```

Replacement preserves position, while deletion followed by insertion appends a key.

</details>

[Back to list](#output-prediction)

---

## O018

**GroupBy key coercion** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=Object.groupBy([1,2,3],n=>n%2); return [Object.getPrototypeOf(a)===null,a['0'],a['1']];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,[2],[1,3]]
```

Object.groupBy stores coerced keys in a null-prototype object.

</details>

[Back to list](#output-prediction)

---

## O019

**Map.groupBy identity** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const keyA={}, keyB={}; const m=Map.groupBy([1,2,3],n=>n%2?keyA:keyB); return [m.size,m.get(keyA),m.get(keyB)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[2,[1,3],[2]]
```

Map.groupBy uses original key identities, not string coercion.

</details>

[Back to list](#output-prediction)

---

## O020

**Set operations without mutation** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=new Set([1,2,3]),b=new Set([2,4]); return [[...a.intersection(b)],[...a.difference(b)],[...a]];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[[2],[1,3],[1,2,3]]
```

These operations create new sets and do not mutate the input.

</details>

[Back to list](#output-prediction)

---

## O021

**Object integer-like key ordering** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const o={z:0,'10':1,'2':2,a:3}; return Object.keys(o);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["2","10","z","a"]
```

Index-like property names precede other string keys and are numerically ordered.

</details>

[Back to list](#output-prediction)

---

## O022

**Own keys versus inherited keys** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const o=Object.create({x:1}); o.y=2; return [Object.keys(o),'x' in o,Object.hasOwn(o,'x')];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[["y"],true,false]
```

Object.keys enumerates own enumerable keys; in traverses prototypes.

</details>

[Back to list](#output-prediction)

---

## O023

**Object property descriptor flags** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const o={}; Object.defineProperty(o,'n',{value:2}); return [Object.keys(o),Object.getOwnPropertyDescriptor(o,'n').writable];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[[],false]
```

New descriptor flags omitted in defineProperty default to false.

</details>

[Back to list](#output-prediction)

---

## O024

**Symbol property enumeration** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const s=Symbol('k'),o={[s]:4,a:2}; return [Object.keys(o),Reflect.ownKeys(o).length,Object.getOwnPropertySymbols(o).length];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[["a"],2,1]
```

Object.keys excludes symbols; Reflect.ownKeys and symbol-specific enumeration include them.

</details>

[Back to list](#output-prediction)

---

## O025

**Assign invokes a setter** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let seen=[]; const target={set n(v){seen.push(v)}}; Object.assign(target,{n:6}); return seen;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[6]
```

Assignment semantics can invoke the target's setter.

</details>

[Back to list](#output-prediction)

---

## O026

**Spread converts getter to data property** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let count=0; const src={get n(){return ++count}}; const dst={...src}; return [dst.n,dst.n,count];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,1,1]
```

Spread reads the getter once, then creates an ordinary data property.

</details>

[Back to list](#output-prediction)

---

## O027

**Freeze shallow mutation** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=Object.freeze({nested:{x:1}}); a.nested.x=9; return [Object.isFrozen(a),a.nested.x];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,9]
```

Freeze prevents changing outer own properties, not referenced objects.

</details>

[Back to list](#output-prediction)

---

## O028

**Structured graph clone** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const o={x:1}; o.self=o; const c=structuredClone(o); return [c!==o,c.self===c,c.x];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,true,1]
```

Structured clone preserves graph cycles in the copied result.

</details>

[Back to list](#output-prediction)

---

## O029

**Private fields inherited methods** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
class A{#x=7; get(){return this.#x}} class B extends A{} return new B().get();
```

<details><summary>Expected JSON result and reasoning</summary>

```json
7
```

The derived instance includes private elements initialized by the base constructor.

</details>

[Back to list](#output-prediction)

---

## O030

**Static field initialization count** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let n=0; class Box{static total=++n; value=++n;} const a=new Box(),b=new Box(); return [Box.total,a.value,b.value];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,2,3]
```

Static field evaluation runs once, instance field evaluation runs per construction.

</details>

[Back to list](#output-prediction)

---

## O031

**Subclass method receiver** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
class A{show(){return this.label}} class B extends A{label='B'; show(){return super.show()+'!'}} return new B().show();
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"B!"
```

Super chooses the base method but uses the derived receiver.

</details>

[Back to list](#output-prediction)

---

## O032

**Constructor return overrides instance** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function A(){this.n=1;return {n:2}} return new A().n;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
2
```

Ordinary constructor explicit object returns can replace the constructed instance.

</details>

[Back to list](#output-prediction)

---

## O033

**Bound constructor ignores bound receiver** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function User(name){this.name=name} const other={}; const Bound=User.bind(other,'Asha'); const u=new Bound(); return [u.name,other.name===undefined,u instanceof User];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["Asha",true,true]
```

Construction uses a newly created receiver; bound leading arguments still apply.

</details>

[Back to list](#output-prediction)

---

## O034

**Closure per factory** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function make(){let n=0;return()=>++n} const a=make(),b=make(); return [a(),a(),b(),a()];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,2,1,3]
```

Each factory invocation establishes a separate captured environment.

</details>

[Back to list](#output-prediction)

---

## O035

**Shared outer binding** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let score=1; const get=()=>score; score=9; return get();
```

<details><summary>Expected JSON result and reasoning</summary>

```json
9
```

Closures read the binding's current value, not its original snapshot.

</details>

[Back to list](#output-prediction)

---

## O036

**Loop lexical bindings** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const v=[],l=[]; for(var i=0;i<3;i++){v.push(()=>i)} for(let j=0;j<3;j++){l.push(()=>j)} return [v.map(f=>f()),l.map(f=>f())];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[[3,3,3],[0,1,2]]
```

Var shares a function binding while let provides per-iteration bindings.

</details>

[Back to list](#output-prediction)

---

## O037

**Named function expression recursion** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const fib=function recur(n){return n<2?n:recur(n-1)+recur(n-2)};return [fib(6),typeof recur];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[8,"undefined"]
```

The inner function name is available recursively but not as an outer binding.

</details>

[Back to list](#output-prediction)

---

## O038

**Bound arguments precedence** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function add(a,b){return this.base+a+b} const f=add.bind({base:10},2); const g=f.bind({base:99},3); return [f(4),g()];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[16,15]
```

Rebinding a bound function adds arguments but doesn't replace the originally bound receiver.

</details>

[Back to list](#output-prediction)

---

## O039

**Arrow call receiver ignored** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const obj={n:4,make(){return ()=>this.n}}; const fn=obj.make(); return fn.call({n:9});
```

<details><summary>Expected JSON result and reasoning</summary>

```json
4
```

The arrow captures the surrounding method call receiver.

</details>

[Back to list](#output-prediction)

---

## O040

**Rest parameter length** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function f(a,b=2,...xs){return [f.length,a,b,xs]} return f(1,undefined,3,4);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,1,2,[3,4]]
```

Function.length stops before the first default parameter and excludes rest parameters.

</details>

[Back to list](#output-prediction)

---

## O041

**Default parameter environment** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const x=4; function f(a=x){let x=8;return a} return f();
```

<details><summary>Expected JSON result and reasoning</summary>

```json
4
```

Default evaluation sees its surrounding lexical environment, not later body bindings.

</details>

[Back to list](#output-prediction)

---

## O042

**Destructuring lazy default** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let hits=0; const {x=++hits,y=++hits}={x:null}; return [x,y,hits];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[null,1,1]
```

Null is retained; only the missing y triggers the default expression.

</details>

[Back to list](#output-prediction)

---

## O043

**Object rest drops specified keys** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const {a,...rest}={a:1,b:2,c:3}; return [a,rest];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,{"b":2,"c":3}]
```

Object rest collects remaining own enumerable properties.

</details>

[Back to list](#output-prediction)

---

## O044

**Rest and spread iteration** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function sum(...xs){return xs.reduce((a,b)=>a+b,0)} return sum(...new Set([2,2,4,5]));
```

<details><summary>Expected JSON result and reasoning</summary>

```json
11
```

Set removes the duplicate and spread passes the iterable values as arguments.

</details>

[Back to list](#output-prediction)

---

## O045

**Nullish assignment lazy evaluation** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let n=0; const o={a:0,b:null}; o.a??=++n; o.b??=++n; return [o.a,o.b,n];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[0,1,1]
```

Only b is nullish, so the right operand is evaluated once.

</details>

[Back to list](#output-prediction)

---

## O046

**Short-circuit with truthy data** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [0||8,0??8,'ok'&&6,false&&6];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[8,0,6,false]
```

Logical operators can return their operands instead of a boolean.

</details>

[Back to list](#output-prediction)

---

## O047

**Optional chaining side effects** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let n=0; const o=null; const v=o?.[++n]; return [v===undefined,n];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,0]
```

The optional access short-circuits without evaluating its computed key.

</details>

[Back to list](#output-prediction)

---

## O048

**Object string coercion hint** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const seen=[]; const obj={[Symbol.toPrimitive](hint){seen.push(hint);return 3}}; return [obj+2,String(obj),seen];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[5,"3",["default","string"]]
```

Addition requests default primitive conversion; String requests the string hint.

</details>

[Back to list](#output-prediction)

---

## O049

**Loose equality empty string** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [''==0,''===0,null==undefined,null==0];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,false,true,false]
```

Loose equality coerces the empty string to Number, and null/undefined have their own special equivalence.

</details>

[Back to list](#output-prediction)

---

## O050

**Object.is signed zero** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [0===-0,Object.is(0,-0),Object.is(NaN,NaN),NaN===NaN];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,false,true,false]
```

Object.is differs from strict equality for NaN and signed zero.

</details>

[Back to list](#output-prediction)

---

## O051

**Boolean object truthiness** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const x=new Boolean(false); return [Boolean(x),x.valueOf(),x===false];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,false,false]
```

The wrapper object is truthy even when its held primitive is false.

</details>

[Back to list](#output-prediction)

---

## O052

**Safe integer boundary** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const n=Number.MAX_SAFE_INTEGER; return [n+1===n+2,Number.isSafeInteger(n),Number.isSafeInteger(n+1)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,true,false]
```

Beyond the safe boundary, distinct integer intentions can round to the same Number.

</details>

[Back to list](#output-prediction)

---

## O053

**BigInt quotient and remainder** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [String(-11n/4n),String(-11n%4n)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["-2","-3"]
```

BigInt division truncates toward zero; its remainder retains the dividend's sign.

</details>

[Back to list](#output-prediction)

---

## O054

**Number conversion selection** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [Number('  '),parseInt('16px',10),Number.isNaN(Number('16px')),parseInt('101',2)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[0,16,true,5]
```

Number requires complete numeric syntax while parseInt can stop at a nonmatching digit.

</details>

[Back to list](#output-prediction)

---

## O055

**Signed modulo correction** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const n=-13,m=5; return [n%m,((n%m)+m)%m];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[-3,2]
```

Remainder may be negative; the second expression normalizes it for positive m.

</details>

[Back to list](#output-prediction)

---

## O056

**Unsigned shift** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [-2>>1,-2>>>1];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[-1,2147483647]
```

Arithmetic shift preserves the sign bit; unsigned shift fills high bits with zeros.

</details>

[Back to list](#output-prediction)

---

## O057

**Floating rounding formatting** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [0.1+0.2===0.3,(0.1+0.2).toFixed(2)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,"0.30"]
```

Formatting displays rounded text but doesn't change equality of underlying numeric results.

</details>

[Back to list](#output-prediction)

---

## O058

**UTF-16 versus code points** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const s='A😀'; return [s.length,[...s].length,s.codePointAt(1)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[3,2,128512]
```

The emoji spans two UTF-16 code units but one Unicode code point.

</details>

[Back to list](#output-prediction)

---

## O059

**Canonical Unicode forms** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a='e\u0301',b='\u00e9'; return [a===b,a.normalize()===b.normalize()];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,true]
```

Visually equivalent strings may have different encodings; NFC normalization aligns this example.

</details>

[Back to list](#output-prediction)

---

## O060

**Well-formed string repair** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const s='\ud800x'; return [s.isWellFormed(),s.toWellFormed()];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,"�x"]
```

A lone surrogate is ill-formed and replaced by U+FFFD.

</details>

[Back to list](#output-prediction)

---

## O061

**Global regex state** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const r=/a/g;return [r.test('a'),r.lastIndex,r.test('a'),r.lastIndex];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,1,false,0]
```

The next search begins at lastIndex; a failed global match resets it.

</details>

[Back to list](#output-prediction)

---

## O062

**Sticky regex position** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const r=/x/y;r.lastIndex=1;const a=r.test('abx');r.lastIndex=2;return [a,r.test('abx')];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,true]
```

Sticky matching cannot scan ahead of lastIndex.

</details>

[Back to list](#output-prediction)

---

## O063

**Regex match indices** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const m=/(?<item>tea)/d.exec('iced tea'); return m.indices.groups.item;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[5,8]
```

The d flag exposes start and exclusive end offsets for captures.

</details>

[Back to list](#output-prediction)

---

## O064

**String replacement callback** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return 'x2 y9'.replace(/\d/g,d=>String(Number(d)+1));
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"x3 y10"
```

Each matched digit is converted and independently replaced by the callback.

</details>

[Back to list](#output-prediction)

---

## O065

**String split limit** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return 'a:b:c:d'.split(':',2);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["a","b"]
```

Limit caps the returned substrings; it does not retain the unprocessed remainder.

</details>

[Back to list](#output-prediction)

---

## O066

**Intl grapheme clusters** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const sg=new Intl.Segmenter('en',{granularity:'grapheme'});return [...sg.segment('e\u0301🙂')].map(p=>p.segment);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["é","🙂"]
```

Grapheme segmentation retains the combining mark with its base letter.

</details>

[Back to list](#output-prediction)

---

## O067

**JSON omission and array nulls** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [JSON.stringify({a:undefined,b:NaN,c:5}),JSON.stringify([undefined,NaN,5])];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["{\"b\":null,\"c\":5}","[null,null,5]"]
```

Object undefined values are omitted; array positions and nonfinite numbers serialize as null.

</details>

[Back to list](#output-prediction)

---

## O068

**JSON replacer omit key** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return JSON.stringify({id:7,token:'demo',active:true},(key,v)=>key==='token'?undefined:v);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"{\"id\":7,\"active\":true}"
```

The replacer returns undefined to omit an object property.

</details>

[Back to list](#output-prediction)

---

## O069

**JSON reviver removes field** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return JSON.parse('{"x":2,"y":4}',(k,v)=>k==='x'?undefined:v);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
{"y":4}
```

An undefined reviver return removes that property from the reconstructed object.

</details>

[Back to list](#output-prediction)

---

## O070

**JSON date conversion** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const x=new Date('2027-01-01T00:00:00Z'); return [JSON.stringify(x),typeof JSON.parse(JSON.stringify(x))];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["\"2027-01-01T00:00:00.000Z\"","string"]
```

Date.toJSON supplies a string; parsing alone doesn't reconstruct a Date instance.

</details>

[Back to list](#output-prediction)

---

## O071

**UTC calendar rollover** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const d=new Date('2026-12-31T23:30:00-02:00'); return [d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate()];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[2027,0,1]
```

The explicit offset shifts the instant into January in UTC; months are zero-based.

</details>

[Back to list](#output-prediction)

---

## O072

**Invalid Date detection** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return Number.isNaN(new Date('not-a-date').getTime());
```

<details><summary>Expected JSON result and reasoning</summary>

```json
true
```

An invalid date has a NaN time value.

</details>

[Back to list](#output-prediction)

---

## O073

**Typed array wrap and clamp** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [[...new Uint8Array([260,-1,2.9])],[...new Uint8ClampedArray([260,-1,2.9])]];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[[4,255,2],[255,0,3]]
```

Unsigned conversion truncates and wraps; clamped conversion bounds and rounds.

</details>

[Back to list](#output-prediction)

---

## O074

**DataView endian reading** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const v=new DataView(new ArrayBuffer(2));v.setUint16(0,0x1234,false);return [v.getUint16(0,false),v.getUint16(0,true)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[4660,13330]
```

Little-endian reading reverses the byte significance for this two-byte value.

</details>

[Back to list](#output-prediction)

---

## O075

**Typed array view shares buffer** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=new Uint8Array([4,5,6]);const b=a.subarray(1);b[0]=9;return [...a];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[4,9,6]
```

Subarray creates another view over the same backing buffer.

</details>

[Back to list](#output-prediction)

---

## O076

**Typed array slice copies** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=new Uint8Array([4,5,6]);const b=a.slice(1);b[0]=9;return [...a];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[4,5,6]
```

Slice allocates new storage instead of preserving sharing.

</details>

[Back to list](#output-prediction)

---

## O077

**ArrayBuffer transfer detaches** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const b=new ArrayBuffer(4);const c=structuredClone(b,{transfer:[b]});return [b.byteLength,c.byteLength];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[0,4]
```

Transfer moves the buffer's backing memory and detaches the original.

</details>

[Back to list](#output-prediction)

---

## O078

**Generator receive value** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function* g(){const n=yield 2;return n*3} const it=g(); return [it.next(100),it.next(5)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[{"value":2,"done":false},{"value":15,"done":true}]
```

First next starts evaluation; the second supplies the suspended yield's result.

</details>

[Back to list](#output-prediction)

---

## O079

**Iterator close via break** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let closed=false;function* g(){try{yield 1;yield 2}finally{closed=true}}for(const n of g()){break}return closed;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
true
```

For-of early exit closes a generator, allowing its finally cleanup.

</details>

[Back to list](#output-prediction)

---

## O080

**Generator delegation result** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function* a(){yield 1;return 9}function* b(){const n=yield* a();yield n}return [...b()];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,9]
```

Yield* yields delegate values and evaluates to its completion value.

</details>

[Back to list](#output-prediction)

---

## O081

**Iterator laziness** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let visits=0;const it=Iterator.from([1,2,3]).map(x=>{visits++;return x*2});const before=visits,v=it.next().value;return [before,v,visits];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[0,2,1]
```

Iterator helpers apply mapping on demand as next advances the pipeline.

</details>

[Back to list](#output-prediction)

---

## O082

**Async iterator sequence** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
async function* g(){yield 2;yield Promise.resolve(3)}const out=[];for await(const n of g())out.push(n);return out;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[2,3]
```

Async iteration awaits the produced values in sequence.

</details>

[Back to list](#output-prediction)

---

## O083

**Promise executor scheduling** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=[];const p=new Promise(r=>{a.push('executor');r(7)});p.then(n=>a.push(n));a.push('sync');await p;return a;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["executor","sync",7]
```

The executor runs synchronously and then handlers are jobs queued after the current body.

</details>

[Back to list](#output-prediction)

---

## O084

**Promise continuation return** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return await Promise.resolve(3).then(n=>n+4).then(n=>n*2);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
14
```

A callback return determines the next promise's fulfillment value.

</details>

[Back to list](#output-prediction)

---

## O085

**Recovering from rejected promise** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return await Promise.reject('missing').catch(x=>x.length).then(n=>n+1);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
8
```

The catch returns a fulfillment value, so the following then runs.

</details>

[Back to list](#output-prediction)

---

## O086

**Finally preserving result** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return await Promise.resolve(4).finally(()=>99);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
4
```

Normal finally completion preserves the original fulfillment value.

</details>

[Back to list](#output-prediction)

---

## O087

**Finally changing failure** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return await Promise.resolve(4).finally(()=>{throw Error('cleanup')}).catch(e=>e.message);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"cleanup"
```

A thrown cleanup error rejects the downstream promise.

</details>

[Back to list](#output-prediction)

---

## O088

**All result input order** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=new Promise(r=>setTimeout(()=>r('slow'),10));return await Promise.all([a,Promise.resolve('fast'),7]);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["slow","fast",7]
```

All preserves input order even when one promise finishes later.

</details>

[Back to list](#output-prediction)

---

## O089

**AllSettled records** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return await Promise.allSettled([Promise.resolve(2),Promise.reject('bad')]);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[{"status":"fulfilled","value":2},{"status":"rejected","reason":"bad"}]
```

Each settled result describes its individual outcome.

</details>

[Back to list](#output-prediction)

---

## O090

**Any tolerates early rejection** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return await Promise.any([Promise.reject('no'),Promise.resolve('yes')]);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"yes"
```

Rejection does not decide Promise.any if another input fulfills.

</details>

[Back to list](#output-prediction)

---

## O091

**Any empty aggregate** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return await Promise.any([]).catch(e=>[e instanceof AggregateError,e.errors.length]);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,0]
```

An empty collection has no fulfillment and rejects with an empty AggregateError.

</details>

[Back to list](#output-prediction)

---

## O092

**Race's empty pending status** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const race=Promise.race([]);let settled=false;race.then(()=>settled=true,()=>settled=true);await Promise.resolve();return settled;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
false
```

Without inputs, no settlement can win.

</details>

[Back to list](#output-prediction)

---

## O093

**External resolver once only** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const {promise,resolve,reject}=Promise.withResolvers();resolve(4);reject('later');resolve(5);return await promise;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
4
```

Only the first settlement attempt fixes the outcome.

</details>

[Back to list](#output-prediction)

---

## O094

**Async returning promise identity** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const p=Promise.resolve(3);async function f(){return p} const q=f();return [q===p,await q];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,3]
```

Async functions return their own promise adopting the result.

</details>

[Back to list](#output-prediction)

---

## O095

**Await in try catches rejection** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
async function f(){try{return await Promise.reject('fail')}catch(e){return 'caught '+e}}return await f();
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"caught fail"
```

Await converts rejection into a throw inside the surrounding try block.

</details>

[Back to list](#output-prediction)

---

## O096

**No await bypasses local catch** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
async function f(){try{return Promise.reject('fail')}catch(e){return 'caught'}}return await f().catch(x=>x);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"fail"
```

Returning the rejected promise adopts its eventual state after the local try body has returned.

</details>

[Back to list](#output-prediction)

---

## O097

**Microtask queued during reaction** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=[];Promise.resolve().then(()=>{a.push('first');queueMicrotask(()=>a.push('nested'))});queueMicrotask(()=>a.push('second'));await new Promise(r=>setTimeout(r,0));return a;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["first","second","nested"]
```

A new microtask joins the tail after already queued jobs.

</details>

[Back to list](#output-prediction)

---

## O098

**Timer versus microtask** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a=[];setTimeout(()=>a.push('timer'),0);queueMicrotask(()=>a.push('micro'));a.push('sync');await new Promise(r=>setTimeout(r,10));return a;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["sync","micro","timer"]
```

Current synchronous work finishes, then pending microtasks run before later timers.

</details>

[Back to list](#output-prediction)

---

## O099

**Abort reason state** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const c=new AbortController();let hits=0;c.signal.addEventListener('abort',()=>hits++);c.abort('done');c.abort('again');return [c.signal.aborted,c.signal.reason,hits];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,"done",1]
```

Aborting fixes the signal's reason and dispatches the abort event once.

</details>

[Back to list](#output-prediction)

---

## O100

**URL relative resolution** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return new URL('../x','https://example.com/a/b/').href;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"https://example.com/a/x"
```

The relative reference resolves against the base URL's path.

</details>

[Back to list](#output-prediction)

---

## O101

**Repeated query values** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const p=new URLSearchParams('tag=js&tag=web');p.append('tag','api');return [p.get('tag'),p.getAll('tag')];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["js",["js","web","api"]]
```

Get selects the first value; getAll returns every occurrence.

</details>

[Back to list](#output-prediction)

---

## O102

**URLSearchParams space encoding** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const p=new URLSearchParams();p.set('q','a b+c');return p.toString();
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"q=a+b%2Bc"
```

Form-style serialization writes spaces as plus and encodes literal plus signs.

</details>

[Back to list](#output-prediction)

---

## O103

**Response status handling** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const r=new Response('missing',{status:404});return [r.ok,r.status,await r.text()];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,404,"missing"]
```

Response status is independent of successfully reading its body.

</details>

[Back to list](#output-prediction)

---

## O104

**Response body consumed** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const r=new Response('ok');const a=await r.text();let second;try{await r.text();second=false}catch{second=true}return [a,r.bodyUsed,second];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["ok",true,true]
```

The stream is consumed after the first read; a second direct read fails.

</details>

[Back to list](#output-prediction)

---

## O105

**TextDecoder split UTF-8** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const bytes=new TextEncoder().encode('é');const d=new TextDecoder();const a=d.decode(bytes.slice(0,1),{stream:true});const b=d.decode(bytes.slice(1));return [a,b];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["","é"]
```

Streaming decode buffers an incomplete multibyte sequence until the remaining bytes arrive.

</details>

[Back to list](#output-prediction)

---

## O106

**Error cause chain** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const root=new Error('disk');const err=new Error('save failed',{cause:root});return [err.message,err.cause.message];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
["save failed","disk"]
```

Cause retains the original error while the outer error adds context.

</details>

[Back to list](#output-prediction)

---

## O107

**Optional catch binding** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let done=false;try{throw 7}catch{done=true}finally{done=done&&true}return done;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
true
```

A catch binding isn't required when the error value is not used; finally still runs.

</details>

[Back to list](#output-prediction)

---

## O108

**Try return overridden by finally** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function f(){try{return 1}finally{return 2}}return f();
```

<details><summary>Expected JSON result and reasoning</summary>

```json
2
```

An abrupt completion of finally overrides the earlier return, often an unintended bug.

</details>

[Back to list](#output-prediction)

---

## O109

**Reflect.set readonly failure** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const o={};Object.defineProperty(o,'x',{value:1,writable:false});return [Reflect.set(o,'x',9),o.x];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,1]
```

Reflect.set reports inability to write without strict-assignment syntax throwing here.

</details>

[Back to list](#output-prediction)

---

## O110

**Proxy receiver preservation** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const target={x:2,get total(){return this.x*3}};const p=new Proxy(target,{get(t,k,r){if(k==='x')return 5;return Reflect.get(t,k,r)}});return [p.total,target.total];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[15,6]
```

Reflect.get forwards the proxy receiver to the getter, whose this.x accesses the trap.

</details>

[Back to list](#output-prediction)

---

## O111

**Revocable proxy state** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const {proxy,revoke}=Proxy.revocable({x:1},{});const a=proxy.x;revoke();let b;try{proxy.x;b=false}catch{b=true}return [a,b];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,true]
```

After revocation, the proxy no longer delegates operations and access throws.

</details>

[Back to list](#output-prediction)

---

## O112

**Symbol registry identity** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [Symbol('x')===Symbol('x'),Symbol.for('x')===Symbol.for('x'),Symbol.keyFor(Symbol.for('x'))];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,true,"x"]
```

Ordinary Symbol calls create fresh identities; Symbol.for reuses registry entries.

</details>

[Back to list](#output-prediction)

---

## O113

**Symbol.iterator custom object** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const x={*[Symbol.iterator](){yield 4;yield 9}};return [...x];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[4,9]
```

Spread invokes the iterable's iterator protocol.

</details>

[Back to list](#output-prediction)

---

## O114

**Symbol.hasInstance custom semantics** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
class Even{static [Symbol.hasInstance](x){return typeof x==='number'&&x%2===0}}return [4 instanceof Even,3 instanceof Even];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,false]
```

A custom hasInstance method controls the instanceof result.

</details>

[Back to list](#output-prediction)

---

## O115

**WeakMap object identity** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const a={},b={};const m=new WeakMap([[a,6]]);return [m.has(a),m.has(b),m.get(a)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,false,6]
```

Different empty objects are different WeakMap keys.

</details>

[Back to list](#output-prediction)

---

## O116

**Destructuring swap** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let a=2,b=5;[a,b]=[b,a];return [a,b];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[5,2]
```

The right-side array is evaluated before destructuring assignments.

</details>

[Back to list](#output-prediction)

---

## O117

**Computed property with missing key** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const key='score';const o={[key]:8};const {missing=1,...rest}=o;return [missing,rest.score];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,8]
```

Computed keys use evaluated values; missing binding gets a default.

</details>

[Back to list](#output-prediction)

---

## O118

**NaN sorting comparator pitfall** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const vals=['3','x','2'];return vals.map(Number).map(Number.isNaN);
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[false,true,false]
```

One invalid numeric conversion produces NaN; handle invalid values explicitly before numeric sort.

</details>

[Back to list](#output-prediction)

---

## O119

**Delete object versus prototype** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const o=Object.create({x:4});o.x=7;delete o.x;return [o.x,Object.hasOwn(o,'x')];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[4,false]
```

Deleting the own property reveals the inherited value.

</details>

[Back to list](#output-prediction)

---

## O120

**Freeze failure in strict code** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const o=Object.freeze({x:1});let threw=false;try{(function(){'use strict';o.x=2})()}catch{threw=true}return [o.x,threw];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[1,true]
```

Strict code throws on writing the nonwritable frozen property.

</details>

[Back to list](#output-prediction)

---

## O121

**Map callback parseInt radix trap** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return ['10','10','10'].map((x,i)=>{const n=parseInt(x,i);return Number.isNaN(n)?'NaN':n});
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[10,"NaN",2]
```

A mapping index used as radix changes parseInt behavior; explicitly choose decimal.

</details>

[Back to list](#output-prediction)

---

## O122

**Function declaration duplicate in body** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
function scope(){function f(){return 1} function f(){return 2}return f()}return scope();
```

<details><summary>Expected JSON result and reasoning</summary>

```json
2
```

Same-scope function declarations at function-body level can resolve to the later declaration.

</details>

[Back to list](#output-prediction)

---

## O123

**TDZ under typeof** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
let out;try{{out=typeof n;let n=1}}catch(e){out=e.name}return out;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"ReferenceError"
```

Typeof does not bypass a lexical binding's uninitialized state.

</details>

[Back to list](#output-prediction)

---

## O124

**JSON circular throw** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
const obj={};obj.self=obj;let n;try{JSON.stringify(obj)}catch(e){n=e.name}return n;
```

<details><summary>Expected JSON result and reasoning</summary>

```json
"TypeError"
```

Ordinary JSON serialization cannot represent a cycle and throws.

</details>

[Back to list](#output-prediction)

---

## O125

**Number.isInteger precision caveat** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

```js
return [Number.isInteger(5.0000000000000001),Number.isSafeInteger(9007199254740992)];
```

<details><summary>Expected JSON result and reasoning</summary>

```json
[true,false]
```

The first literal rounds to the representable integer 5; the second exceeds the safe range.

</details>

[Back to list](#output-prediction)
