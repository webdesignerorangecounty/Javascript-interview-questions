# Modern Ecmascript

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q412 · What does the year in ECMAScript 2026 mean?](#q412)
- [Q413 · How should a reader classify TC39 proposals before using them?](#q413)
- [Q414 · What is the benefit of feature detection for new methods?](#q414)
- [Q415 · Why does the Temporal API distinguish Instant and PlainDate?](#q415)
- [Q416 · What are import attributes intended to communicate?](#q416)
- [Q417 · Why is JSON module import different from fetch followed by JSON.parse?](#q417)
- [Q418 · What does Symbol.dispose express?](#q418)
- [Q419 · Why does await using need asynchronous disposal semantics?](#q419)
- [Q420 · What is a resizable ArrayBuffer intended to support?](#q420)
- [Q421 · What is the risk of assuming a typed array's buffer length never changes?](#q421)
- [Q422 · What is the purpose of Uint8Array base64 and hex helpers?](#q422)
- [Q423 · Why can Error cause improve debugging?](#q423)
- [Q424 · Why does Error.stack not form a stable machine-readable protocol?](#q424)
- [Q425 · What does Math.sumPrecise improve over a simple floating-point loop?](#q425)
- [Q426 · How can Iterator.concat connect separate data sources?](#q426)
- [Q427 · Why use Error.isError instead of instanceof Error across realms?](#q427)
- [Q428 · What does Map.getOrInsert return for an existing key holding undefined?](#q428)
- [Q429 · How does Map.getOrInsertComputed avoid unnecessary work?](#q429)
- [Q430 · When is WeakMap.getOrInsertComputed useful?](#q430)
- [Q431 · How can the third JSON.parse reviver argument help decode a large integer?](#q431)
- [Q432 · How does JSON.rawJSON change a serialization pipeline?](#q432)
- [Q433 · What is Float16Array useful for and what does it sacrifice?](#q433)
- [Q434 · How do inline RegExp flag modifiers differ from global regex flags?](#q434)
- [Q435 · Why is Temporal not identical to a Date replacement available everywhere?](#q435)
- [Q436 · What does Math.f16round simulate without storing a typed array?](#q436)

## Q412

**What does the year in ECMAScript 2026 mean?**

Level: Intermediate

<details><summary>Interview answer</summary>

It refers to the annual ECMA-262 publication, not a JavaScript package version. The living specification may already reflect completed proposals for a subsequent edition.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q413

**How should a reader classify TC39 proposals before using them?**

Level: Intermediate

<details><summary>Interview answer</summary>

Look at the official proposal stage and annual specification inclusion. A stage 4 feature is completed, but real engine support is a separate compatibility question.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q414

**What is the benefit of feature detection for new methods?**

Level: Intermediate

<details><summary>Interview answer</summary>

Checking that a capability exists enables a compatible fallback on older runtimes. Avoid guessing support by user-agent string or assuming specification publication equals browser availability.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q415

**Why does the Temporal API distinguish Instant and PlainDate?**

Level: Advanced

<details><summary>Interview answer</summary>

An instant represents an absolute timeline point while a plain date describes a calendar date without an implied timezone. This avoids converting date-only values into accidental instants.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q416

**What are import attributes intended to communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

A module import may include attributes indicating properties such as a JSON module type. Hosts may enforce that interpretation and supported attributes; test deployment tooling.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q417

**Why is JSON module import different from fetch followed by JSON.parse?**

Level: Intermediate

<details><summary>Interview answer</summary>

Module loading uses host module resolution, module evaluation/caching and import attributes where required. Fetch is a networking API returning a response whose body must be consumed.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q418

**What does Symbol.dispose express?**

Level: Intermediate

<details><summary>Interview answer</summary>

A synchronous disposal method for resources participating in explicit resource management. Define cleanup and use supported syntax or an explicit disposal call.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q419

**Why does await using need asynchronous disposal semantics?**

Level: Advanced

<details><summary>Interview answer</summary>

It permits awaiting asynchronous cleanup before leaving the scope. This matters when resource closing itself returns a promise; verify feature support.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q420

**What is a resizable ArrayBuffer intended to support?**

Level: Intermediate

<details><summary>Interview answer</summary>

A buffer can have a maximum byte size and change its current length where supported, enabling dynamic binary storage. Views may track length or become out of bounds depending on construction.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q421

**What is the risk of assuming a typed array's buffer length never changes?**

Level: Advanced

<details><summary>Interview answer</summary>

Resizable or growable backing memory can change lengths and view availability. Check supported buffer semantics and ensure operations handle current bounds safely.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q422

**What is the purpose of Uint8Array base64 and hex helpers?**

Level: Intermediate

<details><summary>Interview answer</summary>

Supporting engines can encode/decode raw bytes to common textual representations directly. Such encodings are not encryption and do not conceal sensitive data.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q423

**Why can Error cause improve debugging?**

Level: Intermediate

<details><summary>Interview answer</summary>

When wrapping a lower-level error, cause preserves the underlying value while providing additional context. Avoid leaking internal details to unauthorized clients.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q424

**Why does Error.stack not form a stable machine-readable protocol?**

Level: Advanced

<details><summary>Interview answer</summary>

Stack formatting and support vary across engines and hosts. Use explicit error types, codes and context for durable program logic.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q425

**What does Math.sumPrecise improve over a simple floating-point loop?**

Level: Intermediate

<details><summary>Interview answer</summary>

It accumulates an iterable of Number values with less loss caused by mixed magnitudes and cancellation. It still returns a floating-point result, not exact decimal arithmetic. Feature-detect before using it. An empty iterable returns negative zero.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q426

**How can Iterator.concat connect separate data sources?**

Level: Intermediate

<details><summary>Interview answer</summary>

It lazily consumes iterables one after another instead of eagerly allocating a concatenated array. Iterators remain single-pass; closing or stopping iteration can release the active iterator.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q427

**Why use Error.isError instead of instanceof Error across realms?**

Level: Advanced

<details><summary>Interview answer</summary>

The static check recognizes genuine Error objects, including those created in another realm. Prototype impersonation alone does not create an Error object. It is not a test that a value is safe to display.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q428

**What does Map.getOrInsert return for an existing key holding undefined?**

Level: Intermediate

<details><summary>Interview answer</summary>

It returns the stored undefined rather than adding the proposed default because key presence, not the truthiness of the current value, controls insertion. The ordinary get method alone cannot distinguish this situation from a missing key.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q429

**How does Map.getOrInsertComputed avoid unnecessary work?**

Level: Advanced

<details><summary>Interview answer</summary>

For an absent key it calls a supplied function to compute the value to insert. When the key is already present it returns the stored value and does not call the function. Avoid reentrant modifications to the same entry unless the semantics are intentional.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q430

**When is WeakMap.getOrInsertComputed useful?**

Level: Advanced

<details><summary>Interview answer</summary>

It can lazily associate metadata with an eligible weak key without a separate presence check. The computed value is not an independent guarantee of the key staying reachable, and the collection still cannot be enumerated.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q431

**How can the third JSON.parse reviver argument help decode a large integer?**

Level: Advanced

<details><summary>Interview answer</summary>

For primitive values newer engines expose original source text through the context argument. When a schema identifies an integer field, parse its original decimal text as BigInt instead of trusting a Number value which may already be rounded.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q432

**How does JSON.rawJSON change a serialization pipeline?**

Level: Advanced

<details><summary>Interview answer</summary>

It makes a validated primitive JSON fragment available for direct insertion during stringification. For instance, a BigInt replacer can supply decimal digits instead of a quoted string. The recipient may still round that number if its own parser uses Number.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q433

**What is Float16Array useful for and what does it sacrifice?**

Level: Intermediate

<details><summary>Interview answer</summary>

It stores binary16 floating-point values in two bytes each, useful for compact numeric data where supported. It has less range and precision than Float32Array; use the compatible DataView operations for explicit endianness.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q434

**How do inline RegExp flag modifiers differ from global regex flags?**

Level: Intermediate

<details><summary>Interview answer</summary>

A modifier group such as (?i:abc) enables case-insensitive matching only within that group. Supported flag changes are scoped rather than applying to the entire expression. Test the syntax via a constructor on older engines.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q435

**Why is Temporal not identical to a Date replacement available everywhere?**

Level: Advanced

<details><summary>Interview answer</summary>

Temporal distinguishes concepts such as calendar dates, durations and time-zone-aware timestamps. The rolling specification can contain completed proposals before annual publication; use feature detection or a compatible library and do not assume every engine supports the API.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q436

**What does Math.f16round simulate without storing a typed array?**

Level: Intermediate

<details><summary>Interview answer</summary>

It returns the nearest binary16 value represented in a Number, so developers can inspect rounding or precision of half-precision data without an intermediate Float16Array.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)
