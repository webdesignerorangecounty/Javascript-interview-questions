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

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The default is applied only to undefined, not all falsy or null values.

```js
const choose = (x = 7) => x;
return [choose(), choose(null), choose(0)];
```

**Expected JSON:**

```json
[7,null,0]
```

**Hinglish:** choose() ko undefined milne par default 7 use hota hai; null aur 0 explicitly pass hue hain, isliye waise hi remain hote hain.

</details>

[Back to list](#output-prediction)

---

## O002

**Sparse array membership** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A hole is absent; includes reads it as undefined, whereas indexOf skips absent elements.

```js
const arr = [, 9];
return [
  Object.hasOwn(arr, 0),
  0 in arr,
  arr.includes(undefined),
  arr.indexOf(undefined),
];
```

**Expected JSON:**

```json
[false,false,true,-1]
```

**Hinglish:** Index 0 absent hai, isliye hasOwn aur in false. includes hole ko undefined samajhta hai, indexOf hole skip karke -1 deta hai.

</details>

[Back to list](#output-prediction)

---

## O003

**Array reference replacement** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Spread copies the containing array, not nested objects.

```js
const a = [{ n: 5 }];
const b = [...a];
b[0].n = 8;
b.push({ n: 2 });
return [a[0].n, a.length, b.length];
```

**Expected JSON:**

```json
[8,1,2]
```

**Hinglish:** Spread array container ka copy banata hai but nested object share hai; b[0].n change se a mein 8, push sirf b ki length badhata hai.

</details>

[Back to list](#output-prediction)

---

## O004

**Numeric string sorting** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Default sort compares the string representations lexicographically.

```js
return [22, 3, 12, 1].sort();
```

**Expected JSON:**

```json
[1,12,22,3]
```

**Hinglish:** Default sort numbers ko text jaise order karta hai; '1', '12', '22', '3' ka lexical order numeric ascending nahi.

</details>

[Back to list](#output-prediction)

---

## O005

**Stable order under equal comparison** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Modern stable sort preserves relative order for equal comparator keys.

```js
const rows = [
  { k: 2, id: 'a' },
  { k: 1, id: 'b' },
  { k: 2, id: 'c' },
];
return rows.sort((a, b) => a.k - b.k).map((r) => r.id);
```

**Expected JSON:**

```json
["b","a","c"]
```

**Hinglish:** Key 1 wala b pehle aata hai, key 2 wale a aur c pehle se relative order mein rehte hain: stable sort ka result b,a,c.

</details>

[Back to list](#output-prediction)

---

## O006

**Sort copy mutation check** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** ToSorted sorts a copy; the receiver remains unchanged.

```js
const a = [4, 1, 3];
const b = a.toSorted((x, y) => x - y);
return [a, b];
```

**Expected JSON:**

```json
[[4,1,3],[1,3,4]]
```

**Hinglish:** toSorted new sorted copy [1,3,4] banata hai; a apni original order [4,1,3] retain karta hai.

</details>

[Back to list](#output-prediction)

---

## O007

**Remove versus copied splice** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** ToSpliced returns the updated array instead of mutating the input.

```js
const a = ['a', 'b', 'c'];
const b = a.toSpliced(1, 1, 'x', 'y');
return [a, b];
```

**Expected JSON:**

```json
[["a","b","c"],["a","x","y","c"]]
```

**Hinglish:** toSpliced b se index 1 ka element hata ke x,y insert karta hai; a unchanged rehta hai. Result copied array mein a,x,y,c.

</details>

[Back to list](#output-prediction)

---

## O008

**Negative with index** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A negative index counts from the end; with returns a fresh copy.

```js
const a = [7, 8, 9];
return [a.with(-2, 5), a];
```

**Expected JSON:**

```json
[[7,5,9],[7,8,9]]
```

**Hinglish:** Index -2 yani second-last element 8 ki jagah 5. with fresh array return karta hai; original [7,8,9] same.

</details>

[Back to list](#output-prediction)

---

## O009

**Array flattening depth** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Depth 2 removes at most two layers of nested arrays.

```js
return [1, [2, [3, [4]]]].flat(2);
```

**Expected JSON:**

```json
[1,2,3,[4]]
```

**Hinglish:** flat(2) sirf do nesting levels remove karta hai; sabse andar [4] abhi array rehta hai.

</details>

[Back to list](#output-prediction)

---

## O010

**FlatMap with missing items** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Returning an empty array removes an item; one-element or multi-element arrays emit results.

```js
return [2, 3, 4].flatMap((n) => (n % 2 ? [n, n * 10] : []));
```

**Expected JSON:**

```json
[3,30]
```

**Hinglish:** 2 aur 4 even hain toh empty arrays emit aur flatten ho jaati hain. Odd 3 se [3,30] output milta hai.

</details>

[Back to list](#output-prediction)

---

## O011

**Reduce initial accumulator** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The initial accumulator participates before the first element.

```js
return [2, 3, 5].reduce((acc, n) => acc + n, 10);
```

**Expected JSON:**

```json
20
```

**Hinglish:** Accumulator shuruaat mein 10 hai, phir 2+3+5 add hoke 20. Initial value sum ka part hai.

</details>

[Back to list](#output-prediction)

---

## O012

**Reduce sparse array without initial** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Reduce chooses the first present element as its accumulator, then skips holes.

```js
return [, 5, , 2].reduce((a, b) => a - b);
```

**Expected JSON:**

```json
3
```

**Hinglish:** Pehla present value 5 accumulator hai, holes skip ho jaate hain, last 2 subtract karke 3.

</details>

[Back to list](#output-prediction)

---

## O013

**Array.from map callback** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Array.from reads the array-like length and invokes the mapper for successive indices.

```js
return Array.from({ length: 4 }, (_, i) => 2 * i + 1);
```

**Expected JSON:**

```json
[1,3,5,7]
```

**Hinglish:** Array.from length 4 se indices 0,1,2,3 banata hai; 2*i+1 se odd sequence 1,3,5,7.

</details>

[Back to list](#output-prediction)

---

## O014

**Array constructor versus of** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A single numeric Array constructor argument establishes length, not an element.

```js
return [new Array(4).length, Array.of(4).length, Object.hasOwn(new Array(4), 0)];
```

**Expected JSON:**

```json
[4,1,false]
```

**Hinglish:** new Array(4) chaar holes banata hai, Array.of(4) actual single element. Pehle array ka index 0 own property nahi.

</details>

[Back to list](#output-prediction)

---

## O015

**Map's NaN key equality** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Map matches both NaN values using SameValueZero.

```js
const m = new Map([[NaN, 'first']]);
m.set(Number('x'), 'updated');
return [m.size, m.get(NaN)];
```

**Expected JSON:**

```json
[1,"updated"]
```

**Hinglish:** Number('x') NaN hai; Map SameValueZero se existing NaN key update karta hai. Ek hi entry updated value rakhti hai.

</details>

[Back to list](#output-prediction)

---

## O016

**Set objects and primitive identities** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Object keys use identity, while signed zeros and NaN follow SameValueZero.

```js
const a = { n: 1 },
  b = { n: 1 };
return [new Set([a, b, a]).size, new Set([+0, -0, NaN, NaN]).size];
```

**Expected JSON:**

```json
[2,2]
```

**Hinglish:** a aur b alag objects hain, a repeat ignore; signed zeros ek value aur NaN ek value, dono sets size 2.

</details>

[Back to list](#output-prediction)

---

## O017

**Map reinsertion order** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Replacement preserves position, while deletion followed by insertion appends a key.

```js
const m = new Map([
  ['p', 1],
  ['q', 2],
]);
m.set('p', 3);
m.delete('p');
m.set('p', 4);
return [...m];
```

**Expected JSON:**

```json
[["q",2],["p",4]]
```

**Hinglish:** Existing p update se order same, delete/reinsert par p last mein aata hai. Ab q=2 then p=4.

</details>

[Back to list](#output-prediction)

---

## O018

**GroupBy key coercion** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Object.groupBy stores coerced keys in a null-prototype object.

```js
const a = Object.groupBy([1, 2, 3], (n) => n % 2);
return [Object.getPrototypeOf(a) === null, a['0'], a['1']];
```

**Expected JSON:**

```json
[true,[2],[1,3]]
```

**Hinglish:** Object.groupBy parity keys 0,1 property strings bante hain, result null-prototype; even [2], odd [1,3].

</details>

[Back to list](#output-prediction)

---

## O019

**Map.groupBy identity** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Map.groupBy uses original key identities, not string coercion.

```js
const keyA = {},
  keyB = {};
const m = Map.groupBy([1, 2, 3], (n) => (n % 2 ? keyA : keyB));
return [m.size, m.get(keyA), m.get(keyB)];
```

**Expected JSON:**

```json
[2,[1,3],[2]]
```

**Hinglish:** Map.groupBy keyA aur keyB actual object identities use karta hai. Odd [1,3] keyA par, even [2] keyB par.

</details>

[Back to list](#output-prediction)

---

## O020

**Set operations without mutation** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** These operations create new sets and do not mutate the input.

```js
const a = new Set([1, 2, 3]),
  b = new Set([2, 4]);
return [[...a.intersection(b)], [...a.difference(b)], [...a]];
```

**Expected JSON:**

```json
[[2],[1,3],[1,2,3]]
```

**Hinglish:** Intersection common 2, difference 1,3; dono methods new sets dete hain so a unchanged [1,2,3].

</details>

[Back to list](#output-prediction)

---

## O021

**Object integer-like key ordering** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Index-like property names precede other string keys and are numerically ordered.

```js
const o = { z: 0, 10: 1, 2: 2, a: 3 };
return Object.keys(o);
```

**Expected JSON:**

```json
["2","10","z","a"]
```

**Hinglish:** Integer-like keys numeric order 2,10 pehle, phir z,a insertion order mein.

</details>

[Back to list](#output-prediction)

---

## O022

**Own keys versus inherited keys** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Object.keys enumerates own enumerable keys; in traverses prototypes.

```js
const o = Object.create({ x: 1 });
o.y = 2;
return [Object.keys(o), 'x' in o, Object.hasOwn(o, 'x')];
```

**Expected JSON:**

```json
[["y"],true,false]
```

**Hinglish:** y own enumerable key hai, x prototype se inherited hai; in true aur hasOwn false.

</details>

[Back to list](#output-prediction)

---

## O023

**Object property descriptor flags** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** New descriptor flags omitted in defineProperty default to false.

```js
const o = {};
Object.defineProperty(o, 'n', { value: 2 });
return [Object.keys(o), Object.getOwnPropertyDescriptor(o, 'n').writable];
```

**Expected JSON:**

```json
[[],false]
```

**Hinglish:** defineProperty omitted flags false karta hai, n non-enumerable aur non-writable; keys empty.

</details>

[Back to list](#output-prediction)

---

## O024

**Symbol property enumeration** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Object.keys excludes symbols; Reflect.ownKeys and symbol-specific enumeration include them.

```js
const s = Symbol('k'),
  o = { [s]: 4, a: 2 };
return [
  Object.keys(o),
  Reflect.ownKeys(o).length,
  Object.getOwnPropertySymbols(o).length,
];
```

**Expected JSON:**

```json
[["a"],2,1]
```

**Hinglish:** Object.keys symbol ignore karke sirf a deta hai; Reflect.ownKeys dono aur getOwnPropertySymbols ek symbol.

</details>

[Back to list](#output-prediction)

---

## O025

**Assign invokes a setter** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Assignment semantics can invoke the target's setter.

```js
let seen = [];
const target = {
  set n(v) {
    seen.push(v);
  },
};
Object.assign(target, { n: 6 });
return seen;
```

**Expected JSON:**

```json
[6]
```

**Hinglish:** Object.assign target ke n setter se assignment karta hai; setter seen mein 6 push karta hai.

</details>

[Back to list](#output-prediction)

---

## O026

**Spread converts getter to data property** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Spread reads the getter once, then creates an ordinary data property.

```js
let count = 0;
const src = {
  get n() {
    return ++count;
  },
};
const dst = { ...src };
return [dst.n, dst.n, count];
```

**Expected JSON:**

```json
[1,1,1]
```

**Hinglish:** Spread getter ek baar read karke plain data property banata hai. Dono reads 1 aur count bhi 1.

</details>

[Back to list](#output-prediction)

---

## O027

**Freeze shallow mutation** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Freeze prevents changing outer own properties, not referenced objects.

```js
const a = Object.freeze({ nested: { x: 1 } });
a.nested.x = 9;
return [Object.isFrozen(a), a.nested.x];
```

**Expected JSON:**

```json
[true,9]
```

**Hinglish:** Outer object frozen hai, nested x object frozen nahi; 9 update ho jata hai.

</details>

[Back to list](#output-prediction)

---

## O028

**Structured graph clone** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Structured clone preserves graph cycles in the copied result.

```js
const o = { x: 1 };
o.self = o;
const c = structuredClone(o);
return [c !== o, c.self === c, c.x];
```

**Expected JSON:**

```json
[true,true,1]
```

**Hinglish:** Clone naya object hai, but self cycle naye clone ko point karti hai; x ka 1 preserve hai.

</details>

[Back to list](#output-prediction)

---

## O029

**Private fields inherited methods** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The derived instance includes private elements initialized by the base constructor.

```js
class A {
  #x = 7;
  get() {
    return this.#x;
  }
}
class B extends A {}
return new B().get();
```

**Expected JSON:**

```json
7
```

**Hinglish:** B construction A ka private slot initialize karta hai; inherited get correctly this.#x se 7 deta hai.

</details>

[Back to list](#output-prediction)

---

## O030

**Static field initialization count** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Static field evaluation runs once, instance field evaluation runs per construction.

```js
let n = 0;
class Box {
  static total = ++n;
  value = ++n;
}
const a = new Box(),
  b = new Box();
return [Box.total, a.value, b.value];
```

**Expected JSON:**

```json
[1,2,3]
```

**Hinglish:** Static total class create par 1; first instance value 2 aur second value 3. Counter har instance initialization par increment.

</details>

[Back to list](#output-prediction)

---

## O031

**Subclass method receiver** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Super chooses the base method but uses the derived receiver.

```js
class A {
  show() {
    return this.label;
  }
}
class B extends A {
  label = 'B';
  show() {
    return super.show() + '!';
  }
}
return new B().show();
```

**Expected JSON:**

```json
"B!"
```

**Hinglish:** super.show parent method select karta hai but this B instance hai. label B aur suffix !, result B!.

</details>

[Back to list](#output-prediction)

---

## O032

**Constructor return overrides instance** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Ordinary constructor explicit object returns can replace the constructed instance.

```js
function A() {
  this.n = 1;
  return { n: 2 };
}
return new A().n;
```

**Expected JSON:**

```json
2
```

**Hinglish:** Constructor this.n=1 assign karta hai, but explicit returned object {n:2} actual result replace karta hai.

</details>

[Back to list](#output-prediction)

---

## O033

**Bound constructor ignores bound receiver** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Construction uses a newly created receiver; bound leading arguments still apply.

```js
function User(name) {
  this.name = name;
}
const other = {};
const Bound = User.bind(other, 'Asha');
const u = new Bound();
return [u.name, other.name === undefined, u instanceof User];
```

**Expected JSON:**

```json
["Asha",true,true]
```

**Hinglish:** new Bound bound receiver other ko ignore karta hai; name Asha bound argument se milta hai, new instance User ka hai.

</details>

[Back to list](#output-prediction)

---

## O034

**Closure per factory** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Each factory invocation establishes a separate captured environment.

```js
function make() {
  let n = 0;
  return () => ++n;
}
const a = make(),
  b = make();
return [a(), a(), b(), a()];
```

**Expected JSON:**

```json
[1,2,1,3]
```

**Hinglish:** a aur b separate closure counters hain: a 1,2; b first 1; a again 3.

</details>

[Back to list](#output-prediction)

---

## O035

**Shared outer binding** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Closures read the binding's current value, not its original snapshot.

```js
let score = 1;
const get = () => score;
score = 9;
return get();
```

**Expected JSON:**

```json
9
```

**Hinglish:** Closure score binding ko live read karta hai, initial snapshot 1 nahi; assignment ke baad 9 return.

</details>

[Back to list](#output-prediction)

---

## O036

**Loop lexical bindings** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Var shares a function binding while let provides per-iteration bindings.

```js
const v = [],
  l = [];
for (var i = 0; i < 3; i++) {
  v.push(() => i);
}
for (let j = 0; j < 3; j++) {
  l.push(() => j);
}
return [v.map((f) => f()), l.map((f) => f())];
```

**Expected JSON:**

```json
[[3,3,3],[0,1,2]]
```

**Hinglish:** var callbacks ek i binding share karte hain jo loop end par 3. let callbacks har j binding se 0,1,2.

</details>

[Back to list](#output-prediction)

---

## O037

**Named function expression recursion** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The inner function name is available recursively but not as an outer binding.

```js
const fib = function recur(n) {
  return n < 2 ? n : recur(n - 1) + recur(n - 2);
};
return [fib(6), typeof recur];
```

**Expected JSON:**

```json
[8,"undefined"]
```

**Hinglish:** Inner recur name recursion mein visible hai; fib(6)=8. Outer scope mein recur undeclared hai, typeof undefined.

</details>

[Back to list](#output-prediction)

---

## O038

**Bound arguments precedence** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Rebinding a bound function adds arguments but doesn't replace the originally bound receiver.

```js
function add(a, b) {
  return this.base + a + b;
}
const f = add.bind({ base: 10 }, 2);
const g = f.bind({ base: 99 }, 3);
return [f(4), g()];
```

**Expected JSON:**

```json
[16,15]
```

**Hinglish:** f initial base 10 aur a=2 retain karta hai; f(4)=16. g additional b=3 bind karta hai, new receiver ignored; 15.

</details>

[Back to list](#output-prediction)

---

## O039

**Arrow call receiver ignored** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The arrow captures the surrounding method call receiver.

```js
const obj = {
  n: 4,
  make() {
    return () => this.n;
  },
};
const fn = obj.make();
return fn.call({ n: 9 });
```

**Expected JSON:**

```json
4
```

**Hinglish:** Arrow this original obj.make call se capture karta hai. fn.call({n:9}) receiver change nahi karta, output 4.

</details>

[Back to list](#output-prediction)

---

## O040

**Rest parameter length** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Function.length stops before the first default parameter and excludes rest parameters.

```js
function f(a, b = 2, ...xs) {
  return [f.length, a, b, xs];
}
return f(1, undefined, 3, 4);
```

**Expected JSON:**

```json
[1,1,2,[3,4]]
```

**Hinglish:** Function.length first default se pehle sirf a count karta hai. b default 2, rest [3,4].

</details>

[Back to list](#output-prediction)

---

## O041

**Default parameter environment** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Default evaluation sees its surrounding lexical environment, not later body bindings.

```js
const x = 4;
function f(a = x) {
  let x = 8;
  return a;
}
return f();
```

**Expected JSON:**

```json
4
```

**Hinglish:** Default a=x evaluate hone par body ka let x=8 visible nahi; outer x=4 use hota hai.

</details>

[Back to list](#output-prediction)

---

## O042

**Destructuring lazy default** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Null is retained; only the missing y triggers the default expression.

```js
let hits = 0;
const { x = ++hits, y = ++hits } = { x: null };
return [x, y, hits];
```

**Expected JSON:**

```json
[null,1,1]
```

**Hinglish:** x null explicitly available hai, default skip. y absent hai toh hits ek baar increment, y=1.

</details>

[Back to list](#output-prediction)

---

## O043

**Object rest drops specified keys** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Object rest collects remaining own enumerable properties.

```js
const { a, ...rest } = { a: 1, b: 2, c: 3 };
return [a, rest];
```

**Expected JSON:**

```json
[1,{"b":2,"c":3}]
```

**Hinglish:** Destructuring a separate 1 leta hai aur rest remaining enumerable {b:2,c:3} collect karta hai.

</details>

[Back to list](#output-prediction)

---

## O044

**Rest and spread iteration** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Set removes the duplicate and spread passes the iterable values as arguments.

```js
function sum(...xs) {
  return xs.reduce((a, b) => a + b, 0);
}
return sum(...new Set([2, 2, 4, 5]));
```

**Expected JSON:**

```json
11
```

**Hinglish:** Set duplicate 2 remove karta hai. Spread 2,4,5 arguments banata hai aur reduce total 11.

</details>

[Back to list](#output-prediction)

---

## O045

**Nullish assignment lazy evaluation** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Only b is nullish, so the right operand is evaluated once.

```js
let n = 0;
const o = { a: 0, b: null };
o.a ??= ++n;
o.b ??= ++n;
return [o.a, o.b, n];
```

**Expected JSON:**

```json
[0,1,1]
```

**Hinglish:** a=0 nullish nahi, increment skip. b=null ke liye ++n evaluate hokar b=1, n=1.

</details>

[Back to list](#output-prediction)

---

## O046

**Short-circuit with truthy data** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Logical operators can return their operands instead of a boolean.

```js
return [0 || 8, 0 ?? 8, 'ok' && 6, false && 6];
```

**Expected JSON:**

```json
[8,0,6,false]
```

**Hinglish:** OR 0 ko falsy maan kar 8; ?? 0 preserve. 'ok' truthy toh AND 6, false par false hi.

</details>

[Back to list](#output-prediction)

---

## O047

**Optional chaining side effects** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The optional access short-circuits without evaluating its computed key.

```js
let n = 0;
const o = null;
const v = o?.[++n];
return [v === undefined, n];
```

**Expected JSON:**

```json
[true,0]
```

**Hinglish:** o null hone se computed key ++n evaluate nahi hota. v undefined aur n=0.

</details>

[Back to list](#output-prediction)

---

## O048

**Object string coercion hint** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Addition requests default primitive conversion; String requests the string hint.

```js
const seen = [];
const obj = {
  [Symbol.toPrimitive](hint) {
    seen.push(hint);
    return 3;
  },
};
return [obj + 2, String(obj), seen];
```

**Expected JSON:**

```json
[5,"3",["default","string"]]
```

**Hinglish:** Addition default hint se primitive 3 lekar 5, String string hint se '3'. seen dono hints capture karta hai.

</details>

[Back to list](#output-prediction)

---

## O049

**Loose equality empty string** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Loose equality coerces the empty string to Number, and null/undefined have their own special equivalence.

```js
return ['' == 0, '' === 0, null == undefined, null == 0];
```

**Expected JSON:**

```json
[true,false,true,false]
```

**Hinglish:** Loose equality empty string ko 0 bana deti hai; strict coercion nahi. null==undefined special true, null==0 false.

</details>

[Back to list](#output-prediction)

---

## O050

**Object.is signed zero** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Object.is differs from strict equality for NaN and signed zero.

```js
return [0 === -0, Object.is(0, -0), Object.is(NaN, NaN), NaN === NaN];
```

**Expected JSON:**

```json
[true,false,true,false]
```

**Hinglish:** Strict equality signed zeros same aur NaN unequal; Object.is exact opposite in dono corner cases.

</details>

[Back to list](#output-prediction)

---

## O051

**Boolean object truthiness** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The wrapper object is truthy even when its held primitive is false.

```js
const x = new Boolean(false);
return [Boolean(x), x.valueOf(), x === false];
```

**Expected JSON:**

```json
[true,false,false]
```

**Hinglish:** new Boolean(false) object truthy hai. valueOf false primitive deta hai, object itself false primitive ke strict equal nahi.

</details>

[Back to list](#output-prediction)

---

## O052

**Safe integer boundary** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Beyond the safe boundary, distinct integer intentions can round to the same Number.

```js
const n = Number.MAX_SAFE_INTEGER;
return [n + 1 === n + 2, Number.isSafeInteger(n), Number.isSafeInteger(n + 1)];
```

**Expected JSON:**

```json
[true,true,false]
```

**Hinglish:** Safe limit ke baad n+1 aur n+2 same representable Number ho sakte hain; n safe, n+1 unsafe.

</details>

[Back to list](#output-prediction)

---

## O053

**BigInt quotient and remainder** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** BigInt division truncates toward zero; its remainder retains the dividend's sign.

```js
return [String(-11n / 4n), String(-11n % 4n)];
```

**Expected JSON:**

```json
["-2","-3"]
```

**Hinglish:** -11n/4n truncate toward zero se -2n, remainder -3n. String conversion n suffix hata kar text output deta hai.

</details>

[Back to list](#output-prediction)

---

## O054

**Number conversion selection** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Number requires complete numeric syntax while parseInt can stop at a nonmatching digit.

```js
return [
  Number('  '),
  parseInt('16px', 10),
  Number.isNaN(Number('16px')),
  parseInt('101', 2),
];
```

**Expected JSON:**

```json
[0,16,true,5]
```

**Hinglish:** Number spaces ko 0; parseInt 16px prefix 16; Number invalid whole syntax NaN; binary 101 =5.

</details>

[Back to list](#output-prediction)

---

## O055

**Signed modulo correction** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Remainder may be negative; the second expression normalizes it for positive m.

```js
const n = -13,
  m = 5;
return [n % m, ((n % m) + m) % m];
```

**Expected JSON:**

```json
[-3,2]
```

**Hinglish:** -13 remainder 5 se -3. Positive modulo correction ((-3+5)%5) se 2.

</details>

[Back to list](#output-prediction)

---

## O056

**Unsigned shift** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Arithmetic shift preserves the sign bit; unsigned shift fills high bits with zeros.

```js
return [-2 >> 1, -2 >>> 1];
```

**Expected JSON:**

```json
[-1,2147483647]
```

**Hinglish:** Signed right shift negative sign extend karta hai -1; unsigned zero-fill se 2147483647 ka positive 32-bit result.

</details>

[Back to list](#output-prediction)

---

## O057

**Floating rounding formatting** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Formatting displays rounded text but doesn't change equality of underlying numeric results.

```js
return [0.1 + 0.2 === 0.3, (0.1 + 0.2).toFixed(2)];
```

**Expected JSON:**

```json
[false,"0.30"]
```

**Hinglish:** 0.1+0.2 binary rounded Number 0.3 ke strictly equal nahi. toFixed(2) sirf text '0.30' format karta hai.

</details>

[Back to list](#output-prediction)

---

## O058

**UTF-16 versus code points** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The emoji spans two UTF-16 code units but one Unicode code point.

```js
const s = 'A😀';
return [s.length, [...s].length, s.codePointAt(1)];
```

**Expected JSON:**

```json
[3,2,128512]
```

**Hinglish:** 'A' ek UTF-16 unit aur emoji do units; length 3, spread do code points, emoji 128512.

</details>

[Back to list](#output-prediction)

---

## O059

**Canonical Unicode forms** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Visually equivalent strings may have different encodings; NFC normalization aligns this example.

```js
const a = 'e\u0301',
  b = '\u00e9';
return [a === b, a.normalize() === b.normalize()];
```

**Expected JSON:**

```json
[false,true]
```

**Hinglish:** Combining e+accent aur precomposed é binary strings different. NFC normalization equivalent canonical form banati hai.

</details>

[Back to list](#output-prediction)

---

## O060

**Well-formed string repair** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A lone surrogate is ill-formed and replaced by U+FFFD.

```js
const s = '\ud800x';
return [s.isWellFormed(), s.toWellFormed()];
```

**Expected JSON:**

```json
[false,"�x"]
```

**Hinglish:** Lone high surrogate valid pair mein nahi, isWellFormed false. toWellFormed replacement character plus x deta hai.

</details>

[Back to list](#output-prediction)

---

## O061

**Global regex state** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The next search begins at lastIndex; a failed global match resets it.

```js
const r = /a/g;
return [r.test('a'), r.lastIndex, r.test('a'), r.lastIndex];
```

**Expected JSON:**

```json
[true,1,false,0]
```

**Hinglish:** Global regex pehla a match karke lastIndex=1, next search fail aur reset 0.

</details>

[Back to list](#output-prediction)

---

## O062

**Sticky regex position** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Sticky matching cannot scan ahead of lastIndex.

```js
const r = /x/y;
r.lastIndex = 1;
const a = r.test('abx');
r.lastIndex = 2;
return [a, r.test('abx')];
```

**Expected JSON:**

```json
[false,true]
```

**Hinglish:** Sticky match exactly index 1 par b ko x se match nahi kar sakta; index 2 par x match true.

</details>

[Back to list](#output-prediction)

---

## O063

**Regex match indices** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The d flag exposes start and exclusive end offsets for captures.

```js
const m = /(?<item>tea)/d.exec('iced tea');
return m.indices.groups.item;
```

**Expected JSON:**

```json
[5,8]
```

**Hinglish:** 'iced tea' mein tea index 5 se shuru, exclusive end 8. d flag named group offset directly deta hai.

</details>

[Back to list](#output-prediction)

---

## O064

**String replacement callback** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Each matched digit is converted and independently replaced by the callback.

```js
return 'x2 y9'.replace(/\d/g, (d) => String(Number(d) + 1));
```

**Expected JSON:**

```json
"x3 y10"
```

**Hinglish:** Digit 2 ko callback 3 aur 9 ko 10 banata hai; replacements independently, resulting x3 y10.

</details>

[Back to list](#output-prediction)

---

## O065

**String split limit** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Limit caps the returned substrings; it does not retain the unprocessed remainder.

```js
return 'a:b:c:d'.split(':', 2);
```

**Expected JSON:**

```json
["a","b"]
```

**Hinglish:** split limit 2 sirf first do pieces a,b deta hai; c:d remainder retained nahi.

</details>

[Back to list](#output-prediction)

---

## O066

**Intl grapheme clusters** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Grapheme segmentation retains the combining mark with its base letter.

```js
const sg = new Intl.Segmenter('en', { granularity: 'grapheme' });
return [...sg.segment('e\u0301🙂')].map((p) => p.segment);
```

**Expected JSON:**

```json
["é","🙂"]
```

**Hinglish:** Segmenter e aur combining accent ko ek grapheme, smile emoji ko doosra grapheme rakhta hai.

</details>

[Back to list](#output-prediction)

---

## O067

**JSON omission and array nulls** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Object undefined values are omitted; array positions and nonfinite numbers serialize as null.

```js
return [
  JSON.stringify({ a: undefined, b: NaN, c: 5 }),
  JSON.stringify([undefined, NaN, 5]),
];
```

**Expected JSON:**

```json
["{\"b\":null,\"c\":5}","[null,null,5]"]
```

**Hinglish:** Object undefined key a omit, NaN b null. Array mein undefined position null aur NaN bhi null.

</details>

[Back to list](#output-prediction)

---

## O068

**JSON replacer omit key** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The replacer returns undefined to omit an object property.

```js
return JSON.stringify({ id: 7, token: 'demo', active: true }, (key, v) =>
  key === 'token' ? undefined : v
);
```

**Expected JSON:**

```json
"{\"id\":7,\"active\":true}"
```

**Hinglish:** Replacer token key par undefined return karta hai, property omit; id aur active preserved.

</details>

[Back to list](#output-prediction)

---

## O069

**JSON reviver removes field** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** An undefined reviver return removes that property from the reconstructed object.

```js
return JSON.parse('{"x":2,"y":4}', (k, v) => (k === 'x' ? undefined : v));
```

**Expected JSON:**

```json
{"y":4}
```

**Hinglish:** Reviver x par undefined return karne se x delete hota hai; y=4 remain.

</details>

[Back to list](#output-prediction)

---

## O070

**JSON date conversion** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Date.toJSON supplies a string; parsing alone doesn't reconstruct a Date instance.

```js
const x = new Date('2027-01-01T00:00:00Z');
return [JSON.stringify(x), typeof JSON.parse(JSON.stringify(x))];
```

**Expected JSON:**

```json
["\"2027-01-01T00:00:00.000Z\"","string"]
```

**Hinglish:** Date.toJSON ISO UTC string deta hai. JSON.parse usko plain string banata hai, automatically Date constructor nahi.

</details>

[Back to list](#output-prediction)

---

## O071

**UTC calendar rollover** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The explicit offset shifts the instant into January in UTC; months are zero-based.

```js
const d = new Date('2026-12-31T23:30:00-02:00');
return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()];
```

**Expected JSON:**

```json
[2027,0,1]
```

**Hinglish:** -02:00 offset wala 23:30 UTC mein next day 01:30 hai, so year 2027, month zero-based 0, day 1.

</details>

[Back to list](#output-prediction)

---

## O072

**Invalid Date detection** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** An invalid date has a NaN time value.

```js
return Number.isNaN(new Date('not-a-date').getTime());
```

**Expected JSON:**

```json
true
```

**Hinglish:** Invalid date ka getTime NaN hota hai, Number.isNaN true.

</details>

[Back to list](#output-prediction)

---

## O073

**Typed array wrap and clamp** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Unsigned conversion truncates and wraps; clamped conversion bounds and rounds.

```js
return [
  [...new Uint8Array([260, -1, 2.9])],
  [...new Uint8ClampedArray([260, -1, 2.9])],
];
```

**Expected JSON:**

```json
[[4,255,2],[255,0,3]]
```

**Hinglish:** Uint8 260 ko modulo 256 se 4, -1 ko 255, 2.9 truncate 2. Clamped array boundaries 255,0 aur round 3.

</details>

[Back to list](#output-prediction)

---

## O074

**DataView endian reading** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Little-endian reading reverses the byte significance for this two-byte value.

```js
const v = new DataView(new ArrayBuffer(2));
v.setUint16(0, 0x1234, false);
return [v.getUint16(0, false), v.getUint16(0, true)];
```

**Expected JSON:**

```json
[4660,13330]
```

**Hinglish:** Bytes 0x12,0x34 hain. Big endian mein 0x1234=4660; little endian reverse byte significance se 0x3412=13330.

</details>

[Back to list](#output-prediction)

---

## O075

**Typed array view shares buffer** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Subarray creates another view over the same backing buffer.

```js
const a = new Uint8Array([4, 5, 6]);
const b = a.subarray(1);
b[0] = 9;
return [...a];
```

**Expected JSON:**

```json
[4,9,6]
```

**Hinglish:** subarray same buffer share karta hai; b[0] original a[1] ko 9 banata hai.

</details>

[Back to list](#output-prediction)

---

## O076

**Typed array slice copies** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Slice allocates new storage instead of preserving sharing.

```js
const a = new Uint8Array([4, 5, 6]);
const b = a.slice(1);
b[0] = 9;
return [...a];
```

**Expected JSON:**

```json
[4,5,6]
```

**Hinglish:** slice new copied buffer deta hai, b[0] update a ke [4,5,6] ko affect nahi.

</details>

[Back to list](#output-prediction)

---

## O077

**ArrayBuffer transfer detaches** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Transfer moves the buffer's backing memory and detaches the original.

```js
const b = new ArrayBuffer(4);
const c = structuredClone(b, { transfer: [b] });
return [b.byteLength, c.byteLength];
```

**Expected JSON:**

```json
[0,4]
```

**Hinglish:** Transfer source buffer detach karta hai, byteLength 0; destination bytes length 4.

</details>

[Back to list](#output-prediction)

---

## O078

**Generator receive value** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** First next starts evaluation; the second supplies the suspended yield's result.

```js
function* g() {
  const n = yield 2;
  return n * 3;
}
const it = g();
return [it.next(100), it.next(5)];
```

**Expected JSON:**

```json
[{"value":2,"done":false},{"value":15,"done":true}]
```

**Hinglish:** First next(100) generator start karke yield 2; 100 ignored. Next(5) suspended yield ko 5 deta hai, return 15 done true.

</details>

[Back to list](#output-prediction)

---

## O079

**Iterator close via break** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** For-of early exit closes a generator, allowing its finally cleanup.

```js
let closed = false;
function* g() {
  try {
    yield 1;
    yield 2;
  } finally {
    closed = true;
  }
}
for (const n of g()) {
  break;
}
return closed;
```

**Expected JSON:**

```json
true
```

**Hinglish:** for-of break generator close invoke karta hai, finally closed=true run kar deta hai.

</details>

[Back to list](#output-prediction)

---

## O080

**Generator delegation result** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Yield* yields delegate values and evaluates to its completion value.

```js
function* a() {
  yield 1;
  return 9;
}
function* b() {
  const n = yield* a();
  yield n;
}
return [...b()];
```

**Expected JSON:**

```json
[1,9]
```

**Hinglish:** yield* a se 1 outer yield hota hai; inner return 9 expression result n ban kar outer generator 9 bhi yield karta hai.

</details>

[Back to list](#output-prediction)

---

## O081

**Iterator laziness** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Iterator helpers apply mapping on demand as next advances the pipeline.

```js
let visits = 0;
const it = Iterator.from([1, 2, 3]).map((x) => {
  visits++;
  return x * 2;
});
const before = visits,
  v = it.next().value;
return [before, v, visits];
```

**Expected JSON:**

```json
[0,2,1]
```

**Hinglish:** Map helper lazy hai; next se pehle visits=0. Pehla next 1*2=2 aur visits=1.

</details>

[Back to list](#output-prediction)

---

## O082

**Async iterator sequence** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Async iteration awaits the produced values in sequence.

```js
async function* g() {
  yield 2;
  yield Promise.resolve(3);
}
const out = [];
for await (const n of g()) out.push(n);
return out;
```

**Expected JSON:**

```json
[2,3]
```

**Hinglish:** Async generator 2 aur resolved 3 yield karta hai, for-await dono awaited values sequence mein collect karta hai.

</details>

[Back to list](#output-prediction)

---

## O083

**Promise executor scheduling** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The executor runs synchronously and then handlers are jobs queued after the current body.

```js
const a = [];
const p = new Promise((r) => {
  a.push('executor');
  r(7);
});
p.then((n) => a.push(n));
a.push('sync');
await p;
return a;
```

**Expected JSON:**

```json
["executor","sync",7]
```

**Hinglish:** Executor sync push hota hai, phir sync; then reaction stack ke baad 7 push karti hai.

</details>

[Back to list](#output-prediction)

---

## O084

**Promise continuation return** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A callback return determines the next promise's fulfillment value.

```js
return await Promise.resolve(3)
  .then((n) => n + 4)
  .then((n) => n * 2);
```

**Expected JSON:**

```json
14
```

**Hinglish:** Resolved 3 pehla then 7 produce, next double 14. Return value downstream promise fulfillment banta hai.

</details>

[Back to list](#output-prediction)

---

## O085

**Recovering from rejected promise** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The catch returns a fulfillment value, so the following then runs.

```js
return await Promise.reject('missing')
  .catch((x) => x.length)
  .then((n) => n + 1);
```

**Expected JSON:**

```json
8
```

**Hinglish:** Reject 'missing' catch mein string length 7 ban jata hai, subsequent then +1 se 8.

</details>

[Back to list](#output-prediction)

---

## O086

**Finally preserving result** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Normal finally completion preserves the original fulfillment value.

```js
return await Promise.resolve(4).finally(() => 99);
```

**Expected JSON:**

```json
4
```

**Hinglish:** Finally callback 99 return karta hai but normal cleanup original fulfillment 4 preserve karta hai.

</details>

[Back to list](#output-prediction)

---

## O087

**Finally changing failure** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A thrown cleanup error rejects the downstream promise.

```js
return await Promise.resolve(4)
  .finally(() => {
    throw Error('cleanup');
  })
  .catch((e) => e.message);
```

**Expected JSON:**

```json
"cleanup"
```

**Hinglish:** Finally throw cleanup downstream rejection bana deta hai; catch message 'cleanup' return karta hai.

</details>

[Back to list](#output-prediction)

---

## O088

**All result input order** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** All preserves input order even when one promise finishes later.

```js
const a = new Promise((r) => setTimeout(() => r('slow'), 10));
return await Promise.all([a, Promise.resolve('fast'), 7]);
```

**Expected JSON:**

```json
["slow","fast",7]
```

**Hinglish:** Slow promise baad mein complete ho, result input positions mein slow,fast,7 hi aate hain.

</details>

[Back to list](#output-prediction)

---

## O089

**AllSettled records** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Each settled result describes its individual outcome.

```js
return await Promise.allSettled([Promise.resolve(2), Promise.reject('bad')]);
```

**Expected JSON:**

```json
[{"status":"fulfilled","value":2},{"status":"rejected","reason":"bad"}]
```

**Hinglish:** allSettled failure ko reject nahi karta; fulfilled value 2 aur rejected reason bad records deta hai.

</details>

[Back to list](#output-prediction)

---

## O090

**Any tolerates early rejection** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Rejection does not decide Promise.any if another input fulfills.

```js
return await Promise.any([Promise.reject('no'), Promise.resolve('yes')]);
```

**Expected JSON:**

```json
"yes"
```

**Hinglish:** Any pehli rejection no ignore karta hai, kyunki yes fulfill hota hai. Result yes.

</details>

[Back to list](#output-prediction)

---

## O091

**Any empty aggregate** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** An empty collection has no fulfillment and rejects with an empty AggregateError.

```js
return await Promise.any([]).catch((e) => [
  e instanceof AggregateError,
  e.errors.length,
]);
```

**Expected JSON:**

```json
[true,0]
```

**Hinglish:** Empty any mein koi fulfill nahi kar sakta; AggregateError reject hota hai jiske errors empty.

</details>

[Back to list](#output-prediction)

---

## O092

**Race's empty pending status** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Without inputs, no settlement can win.

```js
const race = Promise.race([]);
let settled = false;
race.then(
  () => (settled = true),
  () => (settled = true)
);
await Promise.resolve();
return settled;
```

**Expected JSON:**

```json
false
```

**Hinglish:** Empty race mein settle karne wala input nahi, microtask checkpoint ke baad settled flag false.

</details>

[Back to list](#output-prediction)

---

## O093

**External resolver once only** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Only the first settlement attempt fixes the outcome.

```js
const { promise, resolve, reject } = Promise.withResolvers();
resolve(4);
reject('later');
resolve(5);
return await promise;
```

**Expected JSON:**

```json
4
```

**Hinglish:** Resolver pehli resolve(4) se fixed; later reject aur resolve attempts ignored, output 4.

</details>

[Back to list](#output-prediction)

---

## O094

**Async returning promise identity** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Async functions return their own promise adopting the result.

```js
const p = Promise.resolve(3);
async function f() {
  return p;
}
const q = f();
return [q === p, await q];
```

**Expected JSON:**

```json
[false,3]
```

**Hinglish:** Async function apna promise q create karti hai, p ki settlement adopt karti hai, q===p false while await=3.

</details>

[Back to list](#output-prediction)

---

## O095

**Await in try catches rejection** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Await converts rejection into a throw inside the surrounding try block.

```js
async function f() {
  try {
    return await Promise.reject('fail');
  } catch (e) {
    return 'caught ' + e;
  }
}
return await f();
```

**Expected JSON:**

```json
"caught fail"
```

**Hinglish:** return await rejection ko local try ke andar throw jaisa karta hai; catch 'caught fail' return.

</details>

[Back to list](#output-prediction)

---

## O096

**No await bypasses local catch** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Returning the rejected promise adopts its eventual state after the local try body has returned.

```js
async function f() {
  try {
    return Promise.reject('fail');
  } catch (e) {
    return 'caught';
  }
}
return await f().catch((x) => x);
```

**Expected JSON:**

```json
"fail"
```

**Hinglish:** Direct return rejected promise local try se exit ke baad adoption karta hai; local catch nahi, outer catch 'fail'.

</details>

[Back to list](#output-prediction)

---

## O097

**Microtask queued during reaction** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A new microtask joins the tail after already queued jobs.

```js
const a = [];
Promise.resolve().then(() => {
  a.push('first');
  queueMicrotask(() => a.push('nested'));
});
queueMicrotask(() => a.push('second'));
await new Promise((r) => setTimeout(r, 0));
return a;
```

**Expected JSON:**

```json
["first","second","nested"]
```

**Hinglish:** First reaction pehle nested microtask queue karti hai, lekin second already queued hai; order first,second,nested.

</details>

[Back to list](#output-prediction)

---

## O098

**Timer versus microtask** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Current synchronous work finishes, then pending microtasks run before later timers.

```js
const a = [];
setTimeout(() => a.push('timer'), 0);
queueMicrotask(() => a.push('micro'));
a.push('sync');
await new Promise((r) => setTimeout(r, 10));
return a;
```

**Expected JSON:**

```json
["sync","micro","timer"]
```

**Hinglish:** Synchronous push pehle, microtask checkpoint next aur timer task last: sync,micro,timer.

</details>

[Back to list](#output-prediction)

---

## O099

**Abort reason state** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Aborting fixes the signal's reason and dispatches the abort event once.

```js
const c = new AbortController();
let hits = 0;
c.signal.addEventListener('abort', () => hits++);
c.abort('done');
c.abort('again');
return [c.signal.aborted, c.signal.reason, hits];
```

**Expected JSON:**

```json
[true,"done",1]
```

**Hinglish:** abort first reason done set karke event ek baar fire; subsequent abort('again') ignored.

</details>

[Back to list](#output-prediction)

---

## O100

**URL relative resolution** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The relative reference resolves against the base URL's path.

```js
return new URL('../x', 'https://example.com/a/b/').href;
```

**Expected JSON:**

```json
"https://example.com/a/x"
```

**Hinglish:** Base /a/b/ se ../ parent /a/ tak, x append; resulting absolute https://example.com/a/x.

</details>

[Back to list](#output-prediction)

---

## O101

**Repeated query values** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Get selects the first value; getAll returns every occurrence.

```js
const p = new URLSearchParams('tag=js&tag=web');
p.append('tag', 'api');
return [p.get('tag'), p.getAll('tag')];
```

**Expected JSON:**

```json
["js",["js","web","api"]]
```

**Hinglish:** URLSearchParams get pehla js deta hai; append api ke baad getAll original js,web aur api return karta hai.

</details>

[Back to list](#output-prediction)

---

## O102

**URLSearchParams space encoding** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Form-style serialization writes spaces as plus and encodes literal plus signs.

```js
const p = new URLSearchParams();
p.set('q', 'a b+c');
return p.toString();
```

**Expected JSON:**

```json
"q=a+b%2Bc"
```

**Hinglish:** Form encoding space ko + aur literal plus ko %2B banata hai; q=a+b%2Bc.

</details>

[Back to list](#output-prediction)

---

## O103

**Response status handling** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Response status is independent of successfully reading its body.

```js
const r = new Response('missing', { status: 404 });
return [r.ok, r.status, await r.text()];
```

**Expected JSON:**

```json
[false,404,"missing"]
```

**Hinglish:** 404 status se ok false, but Response body read valid hai. Text missing milta hai.

</details>

[Back to list](#output-prediction)

---

## O104

**Response body consumed** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The stream is consumed after the first read; a second direct read fails.

```js
const r = new Response('ok');
const a = await r.text();
let second;
try {
  await r.text();
  second = false;
} catch {
  second = true;
}
return [a, r.bodyUsed, second];
```

**Expected JSON:**

```json
["ok",true,true]
```

**Hinglish:** First text body consume karti hai, bodyUsed true. Second text read rejects, catch second=true.

</details>

[Back to list](#output-prediction)

---

## O105

**TextDecoder split UTF-8** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Streaming decode buffers an incomplete multibyte sequence until the remaining bytes arrive.

```js
const bytes = new TextEncoder().encode('é');
const d = new TextDecoder();
const a = d.decode(bytes.slice(0, 1), { stream: true });
const b = d.decode(bytes.slice(1));
return [a, b];
```

**Expected JSON:**

```json
["","é"]
```

**Hinglish:** Pehla byte incomplete UTF-8 sequence hai, streaming decode empty string deta hai; next byte complete é banata hai.

</details>

[Back to list](#output-prediction)

---

## O106

**Error cause chain** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Cause retains the original error while the outer error adds context.

```js
const root = new Error('disk');
const err = new Error('save failed', { cause: root });
return [err.message, err.cause.message];
```

**Expected JSON:**

```json
["save failed","disk"]
```

**Hinglish:** Outer error message save failed aur cause inner disk error retain karta hai. Context aur source failure dono available.

</details>

[Back to list](#output-prediction)

---

## O107

**Optional catch binding** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A catch binding isn't required when the error value is not used; finally still runs.

```js
let done = false;
try {
  throw 7;
} catch {
  done = true;
} finally {
  done = done && true;
}
return done;
```

**Expected JSON:**

```json
true
```

**Hinglish:** catch error binding optional hai; thrown 7 discard, done true; finally true maintain karta hai.

</details>

[Back to list](#output-prediction)

---

## O108

**Try return overridden by finally** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** An abrupt completion of finally overrides the earlier return, often an unintended bug.

```js
function f() {
  try {
    return 1;
  } finally {
    return 2;
  }
}
return f();
```

**Expected JSON:**

```json
2
```

**Hinglish:** Finally ka explicit return 2 earlier try return 1 override karta hai, result 2.

</details>

[Back to list](#output-prediction)

---

## O109

**Reflect.set readonly failure** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Reflect.set reports inability to write without strict-assignment syntax throwing here.

```js
const o = {};
Object.defineProperty(o, 'x', { value: 1, writable: false });
return [Reflect.set(o, 'x', 9), o.x];
```

**Expected JSON:**

```json
[false,1]
```

**Hinglish:** Readonly x assign Reflect.set false return karta hai; value 1 unchanged without assignment syntax throw.

</details>

[Back to list](#output-prediction)

---

## O110

**Proxy receiver preservation** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Reflect.get forwards the proxy receiver to the getter, whose this.x accesses the trap.

```js
const target = {
  x: 2,
  get total() {
    return this.x * 3;
  },
};
const p = new Proxy(target, {
  get(t, k, r) {
    if (k === 'x') return 5;
    return Reflect.get(t, k, r);
  },
});
return [p.total, target.total];
```

**Expected JSON:**

```json
[15,6]
```

**Hinglish:** Reflect.get getter ka receiver proxy rakhta hai, this.x trap 5 deta hai; proxy total 15, target 6.

</details>

[Back to list](#output-prediction)

---

## O111

**Revocable proxy state** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** After revocation, the proxy no longer delegates operations and access throws.

```js
const { proxy, revoke } = Proxy.revocable({ x: 1 }, {});
const a = proxy.x;
revoke();
let b;
try {
  proxy.x;
  b = false;
} catch {
  b = true;
}
return [a, b];
```

**Expected JSON:**

```json
[1,true]
```

**Hinglish:** Revocation se pehle proxy.x 1; revoke ke baad lookup TypeError, caught flag true.

</details>

[Back to list](#output-prediction)

---

## O112

**Symbol registry identity** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Ordinary Symbol calls create fresh identities; Symbol.for reuses registry entries.

```js
return [
  Symbol('x') === Symbol('x'),
  Symbol.for('x') === Symbol.for('x'),
  Symbol.keyFor(Symbol.for('x')),
];
```

**Expected JSON:**

```json
[false,true,"x"]
```

**Hinglish:** Symbol('x') calls different identities; Symbol.for registry same symbol; keyFor se x.

</details>

[Back to list](#output-prediction)

---

## O113

**Symbol.iterator custom object** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Spread invokes the iterable's iterator protocol.

```js
const x = {
  *[Symbol.iterator]() {
    yield 4;
    yield 9;
  },
};
return [...x];
```

**Expected JSON:**

```json
[4,9]
```

**Hinglish:** Spread custom Symbol.iterator generator se 4,9 consume karta hai, ordinary object properties iterate nahi.

</details>

[Back to list](#output-prediction)

---

## O114

**Symbol.hasInstance custom semantics** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A custom hasInstance method controls the instanceof result.

```js
class Even {
  static [Symbol.hasInstance](x) {
    return typeof x === 'number' && x % 2 === 0;
  }
}
return [4 instanceof Even, 3 instanceof Even];
```

**Expected JSON:**

```json
[true,false]
```

**Hinglish:** Custom hasInstance even numbers accept karta hai. 4 true aur 3 false, actual constructed instance hona required nahi.

</details>

[Back to list](#output-prediction)

---

## O115

**WeakMap object identity** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Different empty objects are different WeakMap keys.

```js
const a = {},
  b = {};
const m = new WeakMap([[a, 6]]);
return [m.has(a), m.has(b), m.get(a)];
```

**Expected JSON:**

```json
[true,false,6]
```

**Hinglish:** WeakMap key a identity se found, structurally equal-looking b different object; get(a)=6.

</details>

[Back to list](#output-prediction)

---

## O116

**Destructuring swap** · Beginner

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The right-side array is evaluated before destructuring assignments.

```js
let a = 2,
  b = 5;
[a, b] = [b, a];
return [a, b];
```

**Expected JSON:**

```json
[5,2]
```

**Hinglish:** Right array [5,2] pehle evaluate hota hai, then assignments simultaneous-style swap karte hain.

</details>

[Back to list](#output-prediction)

---

## O117

**Computed property with missing key** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Computed keys use evaluated values; missing binding gets a default.

```js
const key = 'score';
const o = { [key]: 8 };
const { missing = 1, ...rest } = o;
return [missing, rest.score];
```

**Expected JSON:**

```json
[1,8]
```

**Hinglish:** Computed key score value 8 store karta hai. Missing default 1; rest mein score 8 retained.

</details>

[Back to list](#output-prediction)

---

## O118

**NaN sorting comparator pitfall** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** One invalid numeric conversion produces NaN; handle invalid values explicitly before numeric sort.

```js
const vals = ['3', 'x', '2'];
return vals.map(Number).map(Number.isNaN);
```

**Expected JSON:**

```json
[false,true,false]
```

**Hinglish:** 'x' Number conversion NaN hai; sort comparator se pehle detect karo. NaN flags false,true,false.

</details>

[Back to list](#output-prediction)

---

## O119

**Delete object versus prototype** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Deleting the own property reveals the inherited value.

```js
const o = Object.create({ x: 4 });
o.x = 7;
delete o.x;
return [o.x, Object.hasOwn(o, 'x')];
```

**Expected JSON:**

```json
[4,false]
```

**Hinglish:** Own x=7 delete karne par prototype x=4 visible ho jata hai; own property false.

</details>

[Back to list](#output-prediction)

---

## O120

**Freeze failure in strict code** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Strict code throws on writing the nonwritable frozen property.

```js
const o = Object.freeze({ x: 1 });
let threw = false;
try {
  (function () {
    'use strict';
    o.x = 2;
  })();
} catch {
  threw = true;
}
return [o.x, threw];
```

**Expected JSON:**

```json
[1,true]
```

**Hinglish:** Frozen x strict assignment throw karta hai; x=1 intact aur threw=true.

</details>

[Back to list](#output-prediction)

---

## O121

**Map callback parseInt radix trap** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** A mapping index used as radix changes parseInt behavior; explicitly choose decimal.

```js
return ['10', '10', '10'].map((x, i) => {
  const n = parseInt(x, i);
  return Number.isNaN(n) ? 'NaN' : n;
});
```

**Expected JSON:**

```json
[10,"NaN",2]
```

**Hinglish:** map index as radix 0,1,2 pass hota hai; '10' decimal 10, invalid base 1 NaN, binary 2.

</details>

[Back to list](#output-prediction)

---

## O122

**Function declaration duplicate in body** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Same-scope function declarations at function-body level can resolve to the later declaration.

```js
function scope() {
  function f() {
    return 1;
  }
  function f() {
    return 2;
  }
  return f();
}
return scope();
```

**Expected JSON:**

```json
2
```

**Hinglish:** Same function body mein second declaration f return 2 effective binding hai, scope()=2.

</details>

[Back to list](#output-prediction)

---

## O123

**TDZ under typeof** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Typeof does not bypass a lexical binding's uninitialized state.

```js
let out;
try {
  {
    out = typeof n;
    let n = 1;
  }
} catch (e) {
  out = e.name;
}
return out;
```

**Expected JSON:**

```json
"ReferenceError"
```

**Hinglish:** n lexical binding TDZ mein hai, typeof bhi ReferenceError, caught error name wahi.

</details>

[Back to list](#output-prediction)

---

## O124

**JSON circular throw** · Intermediate

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** Ordinary JSON serialization cannot represent a cycle and throws.

```js
const obj = {};
obj.self = obj;
let n;
try {
  JSON.stringify(obj);
} catch (e) {
  n = e.name;
}
return n;
```

**Expected JSON:**

```json
"TypeError"
```

**Hinglish:** obj.self cycle JSON tree mein represent nahi ho sakti; stringify TypeError throw.

</details>

[Back to list](#output-prediction)

---

## O125

**Number.isInteger precision caveat** · Advanced

What value does this function return? CommonJS/ESM top-level behaviors are not assumed: every snippet is evaluated within its own async function body.

<details><summary>Code, expected JSON result and reasoning</summary>

**English:** The first literal rounds to the representable integer 5; the second exceeds the safe range.

```js
return [
  Number.isInteger(5.0000000000000001),
  Number.isSafeInteger(9007199254740992),
];
```

**Expected JSON:**

```json
[true,false]
```

**Hinglish:** 5.0000000000000001 literal Number 5 tak round hota hai, integer true. 9007199254740992 safe integer range se bahar.

</details>

[Back to list](#output-prediction)
