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

Slice returns a shallow copied range without changing the original. Splice changes the original by removing and/or inserting elements and returns removed elements.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q117

**When should you use map?**

Level: Beginner

<details><summary>Interview answer</summary>

When each visited element should produce one result element in a new array. Avoid using map purely for side effects; forEach or a loop is clearer.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q118

**What does filter retain?**

Level: Beginner

<details><summary>Interview answer</summary>

Elements whose predicate result converts to true, in original order. It creates a new shallow array, leaving referenced objects shared.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q119

**Why can reduce fail on an empty array?**

Level: Intermediate

<details><summary>Interview answer</summary>

Without an initial accumulator, reduce searches for a present first element and throws if there is none. Pass an appropriate initial value.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q120

**Does forEach wait for async callbacks?**

Level: Intermediate

<details><summary>Interview answer</summary>

No. It ignores callback return values and returns undefined; use for-of with await for serial work or Promise.all with map for concurrent work.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q121

**What does find return when no match exists?**

Level: Beginner

<details><summary>Interview answer</summary>

Undefined. This can be ambiguous if undefined is itself a valid matching value; findIndex returns -1 when there is no match.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q122

**Why does default Array.sort mishandle numeric order?**

Level: Intermediate

<details><summary>Interview answer</summary>

Without a comparator, values are compared as string representations. A numeric ascending comparator uses a-b for finite numbers.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q123

**What makes a comparator well formed?**

Level: Intermediate

<details><summary>Interview answer</summary>

It should be consistent, transitive, antisymmetric in sign and free from side effects that change comparison outcomes. Otherwise ordering can differ across implementations.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q124

**Is Array.sort stable?**

Level: Intermediate

<details><summary>Interview answer</summary>

Modern ECMAScript requires stable sorting, preserving the relative order of equal comparator results. Sort still mutates the original array.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q125

**What does toSorted change?**

Level: Intermediate

<details><summary>Interview answer</summary>

It returns a sorted copy instead of changing the original array. It is useful for immutable updates and is available in modern engines.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q126

**What does toReversed return?**

Level: Intermediate

<details><summary>Interview answer</summary>

A new array with reverse element order. Unlike reverse, it doesn't modify the input.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q127

**When would toSpliced replace splice?**

Level: Intermediate

<details><summary>Interview answer</summary>

When you want an array with changed positions but need to preserve the original array. It returns the updated copy rather than an array of removed elements.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q128

**How does array.with help immutable updates?**

Level: Intermediate

<details><summary>Interview answer</summary>

It returns a copy with one indexed position replaced, and supports negative indices. Out-of-range indices throw RangeError.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q129

**What does Array.prototype.at(-1) return?**

Level: Intermediate

<details><summary>Interview answer</summary>

The last element, or undefined for an empty array. It provides relative indexing without using length-1.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q130

**What does includes use for equality?**

Level: Intermediate

<details><summary>Interview answer</summary>

SameValueZero, allowing includes(NaN) to find NaN unlike indexOf. It doesn't recursively compare object contents.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q131

**Why do sparse holes behave differently than undefined elements?**

Level: Intermediate

<details><summary>Interview answer</summary>

A hole lacks an own indexed property. Methods such as map skip many missing elements, while array iteration values can produce undefined for a hole.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q132

**What does delete arr[index] do?**

Level: Intermediate

<details><summary>Interview answer</summary>

It removes that property but does not shift neighbors or shorten length. Splice removes and shifts when dense positional behavior is needed.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q133

**How does Array.from treat an iterable?**

Level: Intermediate

<details><summary>Interview answer</summary>

It consumes iterable values into a new array and can apply a mapping function. It also supports array-like objects with length when no iterator is supplied.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q134

**What distinction makes Array.of useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

Array.of(3) creates [3], whereas new Array(3) creates an array with length three and holes. Of always treats arguments as elements.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q135

**What does flatMap combine?**

Level: Intermediate

<details><summary>Interview answer</summary>

It maps visited elements and flattens returned arrays one level. It is useful when one input produces zero, one or several result elements.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q136

**What does findLast do?**

Level: Intermediate

<details><summary>Interview answer</summary>

It searches from the end and returns the first matching value in that direction or undefined. findLastIndex supplies the index instead.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q137

**How can you deduplicate primitive values with Set?**

Level: Intermediate

<details><summary>Interview answer</summary>

Construct new Set(values) and spread its iteration result into an array. It preserves initial insertion order and follows SameValueZero equality.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q138

**Why doesn't Set deduplicate structurally equal objects?**

Level: Intermediate

<details><summary>Interview answer</summary>

The keys are object identities. Choose a stable identity key or explicit structural equivalence strategy for records.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q139

**How does Map retain insertion history?**

Level: Intermediate

<details><summary>Interview answer</summary>

Iteration follows first insertion order for existing keys. Changing a key's value preserves position; deleting and reinserting moves it to the end.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q140

**Why does WeakMap not provide size or iteration?**

Level: Advanced

<details><summary>Interview answer</summary>

The presence of weak keys is affected by garbage collection timing. Exposing membership enumeration would make reachability timing observable.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q141

**Which values can modern WeakMap use as keys?**

Level: Intermediate

<details><summary>Interview answer</summary>

Objects and nonregistered symbols under modern ECMAScript. Check engine support for symbol weak keys; ordinary primitives and registered symbols are unsuitable.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q142

**When would Set.intersection be convenient?**

Level: Intermediate

<details><summary>Interview answer</summary>

To return values appearing in two sets under Set equality. Method compatibility depends on the engine; feature detect for older runtimes.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q143

**What does Set.difference calculate?**

Level: Intermediate

<details><summary>Interview answer</summary>

It returns a new set containing receiver elements absent from the supplied set-like object. Order follows the method's specification, and the receiver is not mutated.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q144

**What does Set.symmetricDifference calculate?**

Level: Intermediate

<details><summary>Interview answer</summary>

It builds a new set of values present in exactly one of the two inputs. Useful when comparing selections; distinguish it from ordinary one-sided difference.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q145

**How does Object.groupBy differ from Map.groupBy?**

Level: Intermediate

<details><summary>Interview answer</summary>

Object.groupBy groups under property keys in a null-prototype object, coercing keys; Map.groupBy preserves arbitrary key identities in a Map.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q146

**Why can Array.fromAsync improve asynchronous iteration?**

Level: Advanced

<details><summary>Interview answer</summary>

It consumes sync or async iterable/array-like values and supports an async mapping function, producing a promise for the array; it isn't a parallel Promise.all replacement.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q147

**When does a typed array outperform a standard array?**

Level: Intermediate

<details><summary>Interview answer</summary>

It provides fixed element-format storage backed by a binary buffer, making binary processing and predictable numeric layout convenient. Performance depends on workload and engine.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q148

**What is DataView used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

Reading and writing multi-byte numeric values in an ArrayBuffer with explicit offsets and endianness. Typed arrays use their own element layout.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q149

**Why does Uint8Array assignment wrap numbers?**

Level: Advanced

<details><summary>Interview answer</summary>

Normal unsigned eight-bit conversion maps values modulo 256 after numeric conversion. Uint8ClampedArray instead clamps and rounds into the representable range.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)

---

## Q150

**Why is a typed array not interchangeable with Array?**

Level: Intermediate

<details><summary>Interview answer</summary>

It has fixed binary element representation, doesn't support changing length using push/splice, and uses typed array-specific operations and brand rules.

</details>

[Back to chapter](#arrays-collections) · [All topics](../README.md#interview-theory)
