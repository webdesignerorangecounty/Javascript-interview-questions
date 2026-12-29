# Arrays Collections

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

### Quick comparison cheat sheet

| Structure | Key Types | Ordered | Size Check | GC Behavior |
|---|---|---|---|---|
| `Object` | String / Symbol | Mostly | `Object.keys(o).length` | Strong refs |
| `Map` | Any value | Insertion order | `map.size` | Strong refs |
| `WeakMap` | Objects / Symbols | Not iterable | None | Weakly held keys |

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

**Why it matters / practical detail:** Slice is useful for copying a section without changing the input. Splice can remove or insert elements and returns removed elements, making it dangerous if the array is shared application state.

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

**Example se samjho:** Slice copy deta hai aur original preserve karta hai; splice original mutate karta hai aur removed elements return karta hai. Shared state mein mutation dhyan se.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q117

**When should you use map?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** When each visited element should produce one result element in a new array. Avoid using map purely for side effects; forEach or a loop is clearer.

**Why it matters / practical detail:** Map transforms each existing array element and is ideal for building a same-position list of display values. Use forEach only when effects, not the transformed collection, are intended.

**Hinglish:** map tab use karo jab har present element ko transformed result mein badalna hai. Original array structure directly change nahi hota.

**Example se samjho:** Map existing elements transform karke result array banata hai. Agar sirf side effect chahiye toh forEach; transformed list ka return ignore mat karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q118

**What does filter retain?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Elements whose predicate result converts to true, in original order. It creates a new shallow array, leaving referenced objects shared.

**Why it matters / practical detail:** Filter retains elements whose callback result is truthy; it does not change their object identities. To transform retained values as well, chain map or explicitly build new records.

**Hinglish:** filter callback ke truthy result wale existing elements retain karta hai; output array mein original selected values aate hain.

**Example se samjho:** Filter truthy predicate wale elements retain karta hai, nested object same rehta hai. Records transform karne ke liye map ya naya object create karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q119

**Why can reduce fail on an empty array?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Without an initial accumulator, reduce searches for a present first element and throws if there is none. Pass an appropriate initial value.

**Why it matters / practical detail:** An initial accumulator avoids reduce failing on an empty list and establishes the desired result type. For a numeric total use zero, for grouping initialize an appropriate map or object.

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

**Example se samjho:** Empty array reduce mein initial accumulator na ho toh error. Total ke liye 0, grouping ke liye suitable object ya Map initial value rakho.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q120

**Does forEach wait for async callbacks?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** No. It ignores callback return values and returns undefined; use for-of with await for serial work or Promise.all with map for concurrent work.

**Why it matters / practical detail:** Async callbacks scheduled by forEach produce promises that forEach ignores. Use for-of to await sequential work or map plus Promise.all for independent concurrent work.

**Hinglish:** forEach async callback ke promise ko await nahi karta. Sequential ke liye for-of + await, parallel controlled work ke liye Promise.all.

**Example se samjho:** forEach async callback ke promise ko wait nahi karta. Sequential processing mein for-of + await, independent concurrent task mein map aur Promise.all use karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q121

**What does find return when no match exists?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Undefined. This can be ambiguous if undefined is itself a valid matching value; findIndex returns -1 when there is no match.

**Why it matters / practical detail:** If undefined is itself a legitimate element, find returning undefined cannot distinguish a found undefined from no match. Use findIndex or some when presence is the key requirement.

**Hinglish:** find first matching element return karta hai. Match na ho toh undefined; agar undefined actual element ho sakta hai toh findIndex better.

**Example se samjho:** Array mein actual undefined ho sakta hai, toh find ka undefined result ambiguous hai. Presence check ke liye some ya findIndex use karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q122

**Why does default Array.sort mishandle numeric order?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Without a comparator, values are compared as string representations. A numeric ascending comparator uses a-b for finite numbers.

**Why it matters / practical detail:** Default sort compares string representations, so 10 can precede 2. A numeric comparator defines ascending numeric order and should return a negative, zero or positive value consistently.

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

**Example se samjho:** Default sort numbers ko string jaisa compare karta hai, isliye 10 pehle aa sakta hai. Numeric comparator (- ya + result) explicitly do.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q123

**What makes a comparator well formed?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It should be consistent, transitive, antisymmetric in sign and free from side effects that change comparison outcomes. Otherwise ordering can differ across implementations.

**Why it matters / practical detail:** An inconsistent comparator can produce surprising orders across engines because sorting assumes meaningful pairwise ordering. Return zero for equal keys and avoid side effects in comparisons.

**Hinglish:** Comparator consistent, antisymmetric aur transitive hona chahiye, same values par zero. Random comparator se results unpredictable ho sakte hain.

**Example se samjho:** Comparator consistent, reflexive aur transitive hona chahiye. Equal keys par zero aur comparison mein mutation na karo, warna sort behavior unreliable ho sakta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q124

**Is Array.sort stable?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Modern ECMAScript requires stable sorting, preserving the relative order of equal comparator results. Sort still mutates the original array.

**Why it matters / practical detail:** Stable sorting preserves original order among values that compare equal. This enables sorting by one key and then by another while retaining the earlier ordering within ties.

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

**Example se samjho:** Stable sort equal comparison wale elements ka sequence preserve karta hai. Multiple sort keys ka use karte waqt tie order predictable rehta hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q125

**What does toSorted change?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns a sorted copy instead of changing the original array. It is useful for immutable updates and is available in modern engines.

**Why it matters / practical detail:** ToSorted helps derive a display list without mutating the source array, useful in immutable rendering state. Its copy is shallow, so nested object properties remain shared.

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

**Example se samjho:** toSorted original list mutate nahi karta, derived UI sorting mein useful hai. Nested objects phir bhi shared references ho sakte hain.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q126

**What does toReversed return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A new array with reverse element order. Unlike reverse, it doesn't modify the input.

**Why it matters / practical detail:** ToReversed produces a shallow reversed array and does not mutate the caller's list. It is appropriate when rendering newest-first without changing canonical order.

**Hinglish:** toReversed opposite order ki new array deta hai, unlike reverse jo original mutate karta hai.

**Example se samjho:** toReversed se newest-first display bana sakte ho, original ordering preserve rahegi. Shallow copy ke nested references change nahi hote.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q127

**When would toSpliced replace splice?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When you want an array with changed positions but need to preserve the original array. It returns the updated copy rather than an array of removed elements.

**Why it matters / practical detail:** ToSpliced builds a modified array containing remaining and inserted items rather than returning removed items in place. Use it when the original collection must survive unchanged.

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

**Example se samjho:** toSpliced modified copy return karta hai, original mutate nahi. Splice ke removed-items return ke contract se isko confuse mat karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q128

**How does array.with help immutable updates?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns a copy with one indexed position replaced, and supports negative indices. Out-of-range indices throw RangeError.

**Why it matters / practical detail:** With can replace one element without mutating the array and supports relative indexes. Invalid indexes throw rather than creating a sparse extension, so validate dynamic positions.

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

**Example se samjho:** array.with se selected index replace karke copy milti hai; negative index bhi possible. Out-of-range index error deta hai, isliye UI index validate karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q129

**What does Array.prototype.at(-1) return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The last element, or undefined for an empty array. It provides relative indexing without using length-1.

**Why it matters / practical detail:** At(-1) works without manual length arithmetic and yields undefined for empty arrays. It reads the last value but does not remove it as pop would.

**Hinglish:** at(-1) array ke last element ko return karta hai. Empty array mein undefined; normal arr[-1] named property lookup hai.

**Example se samjho:** at(-1) last item read karta hai, pop ki tarah remove nahi. Empty list mein undefined aayega.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q130

**What does includes use for equality?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** SameValueZero, allowing includes(NaN) to find NaN unlike indexOf. It doesn't recursively compare object contents.

**Why it matters / practical detail:** Includes finds NaN unlike indexOf, because it uses SameValueZero. Objects still match only when the same reference is searched.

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

**Example se samjho:** includes NaN ko find kar sakta hai, indexOf nahi. Objects mein same fields nahi, same reference match chahiye.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q131

**Why do sparse holes behave differently than undefined elements?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A hole lacks an own indexed property. Methods such as map skip many missing elements, while array iteration values can produce undefined for a hole.

**Why it matters / practical detail:** A hole is an absent indexed property, while undefined may be an own element. Mapping, enumeration and membership operations can distinguish them, so normalize sparse data when dense values are expected.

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

**Example se samjho:** Sparse hole mein index property absent hoti hai, undefined element property present ho sakti hai. Dense input chahiye toh pehle normalize karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q132

**What does delete arr[index] do?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It removes that property but does not shift neighbors or shorten length. Splice removes and shifts when dense positional behavior is needed.

**Why it matters / practical detail:** Deleting an array index removes the property without shifting later positions or reducing length. Splice or toSpliced is generally intended when removing a list item.

**Hinglish:** delete arr[i] index ki property hata deta hai lekin length same rehti hai. Compact removal chahiye toh splice.

**Example se samjho:** delete arr[index] se hole create hota hai, length aur baaki indexes wahi. List item remove karne ke liye splice/toSpliced use karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q133

**How does Array.from treat an iterable?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It consumes iterable values into a new array and can apply a mapping function. It also supports array-like objects with length when no iterator is supplied.

**Why it matters / practical detail:** Array.from consumes an iterable into a new array and also supports array-like objects. Its optional mapping callback can combine conversion and transformation.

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

**Example se samjho:** Array.from iterable ya array-like data ko array bana sakta hai. Conversion ke saath mapping callback bhi apply kar sakte ho.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q134

**What distinction makes Array.of useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Array.of(3) creates [3], whereas new Array(3) creates an array with length three and holes. Of always treats arguments as elements.

**Why it matters / practical detail:** Array.of(3) creates an element containing 3; Array(3) invokes the length constructor behavior and creates holes. Array.of avoids ambiguity when constructing one-item arrays.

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

**Example se samjho:** Array.of(3) actual ek value 3 rakhta hai, Array(3) length 3 holes create karta hai. Single numeric item chahiye toh Array.of use karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q135

**What does flatMap combine?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It maps visited elements and flattens returned arrays one level. It is useful when one input produces zero, one or several result elements.

**Why it matters / practical detail:** FlatMap can turn each input into zero, one or multiple output elements, then flatten one level. It does not recursively flatten arbitrary tree structures.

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

**Example se samjho:** flatMap har input se zero, ek ya multiple values produce kar sakta hai aur one-level flatten karta hai. Deep recursion automatically nahi hoti.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q136

**What does findLast do?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It searches from the end and returns the first matching value in that direction or undefined. findLastIndex supplies the index instead.

**Why it matters / practical detail:** FindLast scans from the end and returns the last value satisfying a predicate. It avoids reversing or mutating a list to find the newest matching event.

**Hinglish:** findLast end se reverse search karke last matching value return karta hai, array ko reverse/mutate nahi karta.

**Example se samjho:** findLast end se scan karta hai, newest matching event nikalne ke liye original array reverse karne ki zaroorat nahi.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q137

**How can you deduplicate primitive values with Set?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Construct new Set(values) and spread its iteration result into an array. It preserves initial insertion order and follows SameValueZero equality.

**Why it matters / practical detail:** Construct a Set and spread it into an array to remove duplicate primitive values while preserving first occurrence order. For case-insensitive strings, normalize keys explicitly before deduplication.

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

**Example se samjho:** Primitive duplicates Set se remove ho sakte hain aur order first occurrence ka preserve hota hai. Case-insensitive duplicates ke liye explicit normalized key banani padegi.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q138

**Why doesn't Set deduplicate structurally equal objects?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The keys are object identities. Choose a stable identity key or explicit structural equivalence strategy for records.

**Why it matters / practical detail:** Two records with matching IDs may be distinct objects and both remain in a Set. Use a Map keyed by ID when later entries should replace earlier records.

**Hinglish:** Set object content compare nahi karta, reference compare karta hai. ID-based dedup ke liye Map ya explicit key derive karo.

**Example se samjho:** Same id wale do separate objects Set mein dono rahenge. ID-based dedupe ya latest record choose karna ho toh Map ko id key banao.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q139

**How does Map retain insertion history?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Iteration follows first insertion order for existing keys. Changing a key's value preserves position; deleting and reinserting moves it to the end.

**Why it matters / practical detail:** Updating a Map value under an existing key does not move the key to the end; deleting then reinserting does. This distinction matters when implementing recency tracking.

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

**Example se samjho:** Existing Map key update se uski insertion position nahi badalti. Recency maintain karne ke liye delete karke reinsertion policy define karni padegi.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q140

**Why does WeakMap not provide size or iteration?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The presence of weak keys is affected by garbage collection timing. Exposing membership enumeration would make reachability timing observable.

**Why it matters / practical detail:** WeakMap membership can disappear when keys become unreachable, and exposing enumeration could reveal garbage-collection activity. The API instead supports lookup when the caller still knows the key.

**Hinglish:** WeakMap key reachability GC-dependent hai. Enumeration/size expose karna nondeterministic collection state reveal karega, isliye API nahi deta.

**Example se samjho:** WeakMap keys ki lifetime reachability par depend karti hai. Iteration/count GC timing reveal kar sakta hai, isliye known key ke saath lookup API diya hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q141

**Which values can modern WeakMap use as keys?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Objects and nonregistered symbols under modern ECMAScript. Check engine support for symbol weak keys; ordinary primitives and registered symbols are unsuitable.

**Why it matters / practical detail:** Modern WeakMap supports objects and non-registered symbols as weak keys, whereas ordinary primitive numbers and strings cannot be collected independently as keys. Check runtime support for symbol keys.

**Hinglish:** Modern WeakMap object aur nonregistered symbols accept kar sakta hai; registered symbols, string/number keys nahi. Runtime support check karo.

**Example se samjho:** Modern WeakMap objects aur non-registered symbols support kar sakti hai. Ordinary string/number key nahi chalegi; symbol support target runtime mein check karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q142

**When would Set.intersection be convenient?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** To return values appearing in two sets under Set equality. Method compatibility depends on the engine; feature detect for older runtimes.

**Why it matters / practical detail:** Intersection is useful for finding permissions common to a user and an allowed-resource set. It returns a new set rather than mutating either original set.

**Hinglish:** intersection dono sets mein common values ka new set deta hai, jaise selected users aur eligible users ka overlap.

**Example se samjho:** User permissions aur allowed-resource set ka common part intersection se nikal sakte ho. Dono original sets preserve rehte hain.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q143

**What does Set.difference calculate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns a new set containing receiver elements absent from the supplied set-like object. Order follows the method's specification, and the receiver is not mutated.

**Why it matters / practical detail:** Difference is directional: values in the first set that are absent in the other, not all unequal values. It can show which required capabilities are missing from installed capabilities.

**Hinglish:** difference receiver set mein woh values rakhta hai jo doosre set mein nahi. Direction matters: A-B aur B-A alag hain.

**Example se samjho:** Difference directional hota hai, first set ki values jo second mein nahi. Required aur installed capability compare karke missing values nikal sakte ho.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q144

**What does Set.symmetricDifference calculate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It builds a new set of values present in exactly one of the two inputs. Useful when comparing selections; distinguish it from ordinary one-sided difference.

**Why it matters / practical detail:** Symmetric difference keeps values found in exactly one of the two sets. It is suitable for detecting added and removed tags together, but does not identify which side each came from.

**Hinglish:** symmetricDifference values leta hai jo exactly ek set mein present hain. Common values exclude hoti hain, result new set hai.

**Example se samjho:** Symmetric difference dono sets mein sirf ek side par present tags deta hai. Added aur removed alag identify karne ke liye directional difference bhi chahiye.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q145

**How does Object.groupBy differ from Map.groupBy?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Object.groupBy groups under property keys in a null-prototype object, coercing keys; Map.groupBy preserves arbitrary key identities in a Map.

**Why it matters / practical detail:** Object.groupBy groups under property keys, which can coerce numeric keys to strings. Map.groupBy retains the grouping-key identity, including object keys, when that distinction matters.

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

**Example se samjho:** Object.groupBy keys property keys banata hai, numeric key string ho sakti hai. Map.groupBy key identity preserve karta hai, object grouping ke liye useful hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q146

**Why can Array.fromAsync improve asynchronous iteration?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It consumes sync or async iterable/array-like values and supports an async mapping function, producing a promise for the array; it isn't a parallel Promise.all replacement.

**Why it matters / practical detail:** Array.fromAsync collects asynchronous iterable results and can map them as they arrive. It consumes the entire result into memory, so use streaming iteration when the source could be very large.

**Hinglish:** Array.fromAsync async iterable ko sequentially await karke array accumulate kar sakta hai. Large stream ke liye full collection memory cost samjho.

**Example se samjho:** Array.fromAsync async source ko array mein collect karta hai. Bahut bada stream ho toh saara data memory mein rakhne ke bajaye for-await processing better ho sakti hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q147

**When does a typed array outperform a standard array?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It provides fixed element-format storage backed by a binary buffer, making binary processing and predictable numeric layout convenient. Performance depends on workload and engine.

**Why it matters / practical detail:** Typed arrays store fixed-width numeric elements in an underlying binary buffer, useful for pixel data, audio samples or protocol parsing. They are not guaranteed faster for every workload.

**Hinglish:** Typed array fixed binary element representation use karta hai, numeric buffer work mein compact storage aur predictable layout milta hai. Har case faster ho zaroori nahi.

**Example se samjho:** Typed array fixed-width numeric buffer deta hai, pixels/audio/binary protocols mein useful. Har algorithm mein speed better hogi ye assume mat karo, benchmark karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q148

**What is DataView used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Reading and writing multi-byte numeric values in an ArrayBuffer with explicit offsets and endianness. Typed arrays use their own element layout.

**Why it matters / practical detail:** DataView reads and writes values of different widths and explicitly selected byte order within a binary buffer. It is useful for parsing a protocol header with mixed fields.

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

**Example se samjho:** DataView binary header mein alag numeric sizes aur endian order parse kar sakta hai. Typed array jaise single element type tak limited nahi.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q149

**Why does Uint8Array assignment wrap numbers?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Normal unsigned eight-bit conversion maps values modulo 256 after numeric conversion. Uint8ClampedArray instead clamps and rounds into the representable range.

**Why it matters / practical detail:** Uint8Array stores unsigned eight-bit values, so assignments outside the representable range are converted modulo 256. Uint8ClampedArray instead clamps values to its allowed range.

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

**Example se samjho:** Uint8Array mein 256 se bahar ki value wrap kar sakti hai. Pixel brightness jaise use case mein clamp chahiye toh Uint8ClampedArray ki behavior alag hai.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q150

**Why is a typed array not interchangeable with Array?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It has fixed binary element representation, doesn't support changing length using push/splice, and uses typed array-specific operations and brand rules.

**Why it matters / practical detail:** Typed array length and element representation are constrained by the underlying buffer, unlike a standard array that can grow and contain mixed types. Choose operations appropriate to the view and check buffer detachment.

**Hinglish:** Typed array normal Array nahi, binary buffer view hai. Numeric elements ka fixed representation aur length semantics alag; push/splice available nahi.

**Example se samjho:** Typed array binary buffer view hai, ordinary flexible mixed-type array nahi. Buffer resize/detachment aur element type ki constraints samajhkar methods use karo.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)
