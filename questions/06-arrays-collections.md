# Arrays Collections

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q116 · What is the difference between slice and splice?](#q116)
- [Q117 · When should you use map?](#q117)
- [Q118 · What does filter retain?](#q118)
- [Q119 · Why can reduce fail on an empty array?](#q119)
- [Q120 · Does forEach wait for async callbacks?](#q120)
- [Q121 · What does find return when no match exists?](#q121)
- [Q122 · Why does default Array.sort mishandle numeric order?](#q122)
- [Q123 · What makes a comparator well formed?](#q123)
- [Q124 · Is Array.sort stable?](#q124)
- [Q125 · What does toSorted change?](#q125)
- [Q126 · What does toReversed return?](#q126)
- [Q127 · When would toSpliced replace splice?](#q127)
- [Q128 · How does array.with help immutable updates?](#q128)
- [Q129 · What does Array.prototype.at(-1) return?](#q129)
- [Q130 · What does includes use for equality?](#q130)
- [Q131 · Why do sparse holes behave differently than undefined elements?](#q131)
- [Q132 · What does delete arr[index] do?](#q132)
- [Q133 · How does Array.from treat an iterable?](#q133)
- [Q134 · What distinction makes Array.of useful?](#q134)
- [Q135 · What does flatMap combine?](#q135)
- [Q136 · What does findLast do?](#q136)
- [Q137 · How can you deduplicate primitive values with Set?](#q137)
- [Q138 · Why doesn't Set deduplicate structurally equal objects?](#q138)
- [Q139 · How does Map retain insertion history?](#q139)
- [Q140 · Why does WeakMap not provide size or iteration?](#q140)
- [Q141 · Which values can modern WeakMap use as keys?](#q141)
- [Q142 · When would Set.intersection be convenient?](#q142)
- [Q143 · What does Set.difference calculate?](#q143)
- [Q144 · What does Set.symmetricDifference calculate?](#q144)
- [Q145 · How does Object.groupBy differ from Map.groupBy?](#q145)
- [Q146 · Why can Array.fromAsync improve asynchronous iteration?](#q146)
- [Q147 · When does a typed array outperform a standard array?](#q147)
- [Q148 · What is DataView used for?](#q148)
- [Q149 · Why does Uint8Array assignment wrap numbers?](#q149)
- [Q150 · Why is a typed array not interchangeable with Array?](#q150)

## Q116

**What is the difference between slice and splice?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Slice returns a shallow copied range without changing the original. Splice changes the original by removing and/or inserting elements and returns removed elements.

**Runnable illustration — Remove versus copied splice**

```js
const a = ['a', 'b', 'c'];
const b = a.toSpliced(1, 1, 'x', 'y');
return [a, b];
```

**Expected JSON:**

```json
[["a","b","c"],["a","x","y","c"]]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o007)

**Hinglish:** slice selected elements ki shallow copy return karta hai; splice original array se remove/insert karke removed elements return karta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q117

**When should you use map?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** When each visited element should produce one result element in a new array. Avoid using map purely for side effects; forEach or a loop is clearer.

**Hinglish:** map tab use karo jab har present element ko transformed result mein badalna hai. Original array structure directly change nahi hota.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q118

**What does filter retain?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Elements whose predicate result converts to true, in original order. It creates a new shallow array, leaving referenced objects shared.

**Hinglish:** filter callback ke truthy result wale existing elements retain karta hai; output array mein original selected values aate hain.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q119

**Why can reduce fail on an empty array?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Without an initial accumulator, reduce searches for a present first element and throws if there is none. Pass an appropriate initial value.

**Runnable illustration — Reduce sparse array without initial**

```js
return [, 5, , 2].reduce((a, b) => a - b);
```

**Expected JSON:**

```json
3
```

[Trace and bilingual reasoning](../output-prediction/README.md#o012)

**Hinglish:** Empty array aur missing initial accumulator mein reduce start value nahi dhoondh sakta, so TypeError. Initial value dene se contract clear hota hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q120

**Does forEach wait for async callbacks?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** No. It ignores callback return values and returns undefined; use for-of with await for serial work or Promise.all with map for concurrent work.

**Hinglish:** forEach async callback ke promise ko await nahi karta. Sequential ke liye for-of + await, parallel controlled work ke liye Promise.all.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q121

**What does find return when no match exists?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Undefined. This can be ambiguous if undefined is itself a valid matching value; findIndex returns -1 when there is no match.

**Hinglish:** find first matching element return karta hai. Match na ho toh undefined; agar undefined actual element ho sakta hai toh findIndex better.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q122

**Why does default Array.sort mishandle numeric order?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Without a comparator, values are compared as string representations. A numeric ascending comparator uses a-b for finite numbers.

**Runnable illustration — Numeric string sorting**

```js
return [22, 3, 12, 1].sort();
```

**Expected JSON:**

```json
[1,12,22,3]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o004)

**Hinglish:** Default sort values ko strings ki tarah compare karta hai. Numeric array ke liye (a,b)=>a-b comparator use karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q123

**What makes a comparator well formed?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It should be consistent, transitive, antisymmetric in sign and free from side effects that change comparison outcomes. Otherwise ordering can differ across implementations.

**Hinglish:** Comparator consistent, antisymmetric aur transitive hona chahiye, same values par zero. Random comparator se results unpredictable ho sakte hain.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q124

**Is Array.sort stable?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Modern ECMAScript requires stable sorting, preserving the relative order of equal comparator results. Sort still mutates the original array.

**Runnable illustration — Stable order under equal comparison**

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

[Trace and bilingual reasoning](../output-prediction/README.md#o005)

**Hinglish:** Stable sort mein comparator zero dene par elements ka previous relative order preserve hota hai. Modern ECMAScript stable sort require karta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q125

**What does toSorted change?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns a sorted copy instead of changing the original array. It is useful for immutable updates and is available in modern engines.

**Runnable illustration — Sort copy mutation check**

```js
const a = [4, 1, 3];
const b = a.toSorted((x, y) => x - y);
return [a, b];
```

**Expected JSON:**

```json
[[4,1,3],[1,3,4]]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o006)

**Hinglish:** toSorted sorted fresh array return karta hai aur receiver intact rakhta hai. Nested objects references fir bhi shared ho sakte hain.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q126

**What does toReversed return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A new array with reverse element order. Unlike reverse, it doesn't modify the input.

**Hinglish:** toReversed opposite order ki new array deta hai, unlike reverse jo original mutate karta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q127

**When would toSpliced replace splice?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When you want an array with changed positions but need to preserve the original array. It returns the updated copy rather than an array of removed elements.

**Runnable illustration — Remove versus copied splice**

```js
const a = ['a', 'b', 'c'];
const b = a.toSpliced(1, 1, 'x', 'y');
return [a, b];
```

**Expected JSON:**

```json
[["a","b","c"],["a","x","y","c"]]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o007)

**Hinglish:** toSpliced update ka copy result deta hai jab state mutation avoid karna ho. splice original ko edit karta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q128

**How does array.with help immutable updates?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns a copy with one indexed position replaced, and supports negative indices. Out-of-range indices throw RangeError.

**Runnable illustration — Negative with index**

```js
const a = [7, 8, 9];
return [a.with(-2, 5), a];
```

**Expected JSON:**

```json
[[7,5,9],[7,8,9]]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o008)

**Hinglish:** array.with(index,value) ek position replace karke new array deta hai. Negative index end se count aur invalid index RangeError.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q129

**What does Array.prototype.at(-1) return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The last element, or undefined for an empty array. It provides relative indexing without using length-1.

**Hinglish:** at(-1) array ke last element ko return karta hai. Empty array mein undefined; normal arr[-1] named property lookup hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q130

**What does includes use for equality?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** SameValueZero, allowing includes(NaN) to find NaN unlike indexOf. It doesn't recursively compare object contents.

**Runnable illustration — Sparse array membership**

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

[Trace and bilingual reasoning](../output-prediction/README.md#o002)

**Hinglish:** includes SameValueZero equality use karta hai. Isliye [NaN].includes(NaN) true aur signed zeros equal hote hain.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q131

**Why do sparse holes behave differently than undefined elements?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A hole lacks an own indexed property. Methods such as map skip many missing elements, while array iteration values can produce undefined for a hole.

**Runnable illustration — Sparse array membership**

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

[Trace and bilingual reasoning](../output-prediction/README.md#o002)

**Hinglish:** Sparse hole actual absent property hai, undefined stored value nahi. map hole skip aur includes usse undefined read kar sakta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q132

**What does delete arr[index] do?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It removes that property but does not shift neighbors or shorten length. Splice removes and shifts when dense positional behavior is needed.

**Hinglish:** delete arr[i] index ki property hata deta hai lekin length same rehti hai. Compact removal chahiye toh splice.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q133

**How does Array.from treat an iterable?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It consumes iterable values into a new array and can apply a mapping function. It also supports array-like objects with length when no iterator is supplied.

**Runnable illustration — Array.from map callback**

```js
return Array.from({ length: 4 }, (_, i) => 2 * i + 1);
```

**Expected JSON:**

```json
[1,3,5,7]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o013)

**Hinglish:** Array.from iterable consume karke values ki array banata hai. Optional mapper conversion ke waqt transform kar sakta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q134

**What distinction makes Array.of useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Array.of(3) creates [3], whereas new Array(3) creates an array with length three and holes. Of always treats arguments as elements.

**Runnable illustration — Array constructor versus of**

```js
return [new Array(4).length, Array.of(4).length, Object.hasOwn(new Array(4), 0)];
```

**Expected JSON:**

```json
[4,1,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o014)

**Hinglish:** Array.of(4) single element 4 banata hai; new Array(4) length 4 with holes banata hai. Number input ambiguity avoid hoti hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q135

**What does flatMap combine?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It maps visited elements and flattens returned arrays one level. It is useful when one input produces zero, one or several result elements.

**Runnable illustration — FlatMap with missing items**

```js
return [2, 3, 4].flatMap((n) => (n % 2 ? [n, n * 10] : []));
```

**Expected JSON:**

```json
[3,30]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o010)

**Hinglish:** flatMap ek mapping ke baad one-level flatten karta hai; callback empty array return karke item omit bhi kar sakta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q136

**What does findLast do?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It searches from the end and returns the first matching value in that direction or undefined. findLastIndex supplies the index instead.

**Hinglish:** findLast end se reverse search karke last matching value return karta hai, array ko reverse/mutate nahi karta.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q137

**How can you deduplicate primitive values with Set?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Construct new Set(values) and spread its iteration result into an array. It preserves initial insertion order and follows SameValueZero equality.

**Runnable illustration — Set objects and primitive identities**

```js
const a = { n: 1 },
  b = { n: 1 };
return [new Set([a, b, a]).size, new Set([+0, -0, NaN, NaN]).size];
```

**Expected JSON:**

```json
[2,2]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o016)

**Hinglish:** Set primitive duplicates ko equality rules ke hisab se remove karta hai. Spread se unique values insertion order mein wapas array bana lo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q138

**Why doesn't Set deduplicate structurally equal objects?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The keys are object identities. Choose a stable identity key or explicit structural equivalence strategy for records.

**Hinglish:** Set object content compare nahi karta, reference compare karta hai. ID-based dedup ke liye Map ya explicit key derive karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q139

**How does Map retain insertion history?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Iteration follows first insertion order for existing keys. Changing a key's value preserves position; deleting and reinserting moves it to the end.

**Runnable illustration — Map reinsertion order**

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

[Trace and bilingual reasoning](../output-prediction/README.md#o017)

**Hinglish:** Map insertion order retain karta hai; existing key update position same rakhta hai, delete aur reinsert end mein append karta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q140

**Why does WeakMap not provide size or iteration?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The presence of weak keys is affected by garbage collection timing. Exposing membership enumeration would make reachability timing observable.

**Hinglish:** WeakMap key reachability GC-dependent hai. Enumeration/size expose karna nondeterministic collection state reveal karega, isliye API nahi deta.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q141

**Which values can modern WeakMap use as keys?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Objects and nonregistered symbols under modern ECMAScript. Check engine support for symbol weak keys; ordinary primitives and registered symbols are unsuitable.

**Hinglish:** Modern WeakMap object aur nonregistered symbols accept kar sakta hai; registered symbols, string/number keys nahi. Runtime support check karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q142

**When would Set.intersection be convenient?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** To return values appearing in two sets under Set equality. Method compatibility depends on the engine; feature detect for older runtimes.

**Hinglish:** intersection dono sets mein common values ka new set deta hai, jaise selected users aur eligible users ka overlap.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q143

**What does Set.difference calculate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns a new set containing receiver elements absent from the supplied set-like object. Order follows the method's specification, and the receiver is not mutated.

**Hinglish:** difference receiver set mein woh values rakhta hai jo doosre set mein nahi. Direction matters: A-B aur B-A alag hain.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q144

**What does Set.symmetricDifference calculate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It builds a new set of values present in exactly one of the two inputs. Useful when comparing selections; distinguish it from ordinary one-sided difference.

**Hinglish:** symmetricDifference values leta hai jo exactly ek set mein present hain. Common values exclude hoti hain, result new set hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q145

**How does Object.groupBy differ from Map.groupBy?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Object.groupBy groups under property keys in a null-prototype object, coercing keys; Map.groupBy preserves arbitrary key identities in a Map.

**Runnable illustration — GroupBy key coercion**

```js
const a = Object.groupBy([1, 2, 3], (n) => n % 2);
return [Object.getPrototypeOf(a) === null, a['0'], a['1']];
```

**Expected JSON:**

```json
[true,[2],[1,3]]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o018)

**Hinglish:** Object.groupBy keys property strings/symbols mein convert karta hai; Map.groupBy actual key identity preserve karta hai. Object result null-prototype hota hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q146

**Why can Array.fromAsync improve asynchronous iteration?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It consumes sync or async iterable/array-like values and supports an async mapping function, producing a promise for the array; it isn't a parallel Promise.all replacement.

**Hinglish:** Array.fromAsync async iterable ko sequentially await karke array accumulate kar sakta hai. Large stream ke liye full collection memory cost samjho.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q147

**When does a typed array outperform a standard array?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It provides fixed element-format storage backed by a binary buffer, making binary processing and predictable numeric layout convenient. Performance depends on workload and engine.

**Hinglish:** Typed array fixed binary element representation use karta hai, numeric buffer work mein compact storage aur predictable layout milta hai. Har case faster ho zaroori nahi.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q148

**What is DataView used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Reading and writing multi-byte numeric values in an ArrayBuffer with explicit offsets and endianness. Typed arrays use their own element layout.

**Runnable illustration — DataView endian reading**

```js
const v = new DataView(new ArrayBuffer(2));
v.setUint16(0, 0x1234, false);
return [v.getUint16(0, false), v.getUint16(0, true)];
```

**Expected JSON:**

```json
[4660,13330]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o074)

**Hinglish:** DataView raw buffer par mixed binary types read/write karta hai; explicit endianness aur byte offsets binary protocol parsing mein useful hain.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q149

**Why does Uint8Array assignment wrap numbers?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Normal unsigned eight-bit conversion maps values modulo 256 after numeric conversion. Uint8ClampedArray instead clamps and rounds into the representable range.

**Runnable illustration — Typed array wrap and clamp**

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

[Trace and bilingual reasoning](../output-prediction/README.md#o073)

**Hinglish:** Uint8Array unsigned 8-bit conversion karti hai, so 256 zero aur -1 255 ban sakta hai. Clamped array ka behavior different hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q150

**Why is a typed array not interchangeable with Array?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It has fixed binary element representation, doesn't support changing length using push/splice, and uses typed array-specific operations and brand rules.

**Hinglish:** Typed array normal Array nahi, binary buffer view hai. Numeric elements ka fixed representation aur length semantics alag; push/splice available nahi.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)
