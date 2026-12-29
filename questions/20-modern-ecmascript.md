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

**English:** It refers to the annual ECMA-262 publication, not a JavaScript package version. The living specification may already reflect completed proposals for a subsequent edition.

**Hinglish:** ECMAScript 2026 annual specification edition ka naam hai, runtime package version nahi. Living draft next edition ke completed changes include kar sakta hai.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q413

**How should a reader classify TC39 proposals before using them?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Look at the official proposal stage and annual specification inclusion. A stage 4 feature is completed, but real engine support is a separate compatibility question.

**Hinglish:** TC39 proposal stage aur annual inclusion separate check karo. Stage 4 finalized proposal hai, but engine support independently verify karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q414

**What is the benefit of feature detection for new methods?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Checking that a capability exists enables a compatible fallback on older runtimes. Avoid guessing support by user-agent string or assuming specification publication equals browser availability.

**Hinglish:** New API ke before typeof/capability check fallback choose karne deta hai. User-agent guessing aur published spec ko universal support mat samjho.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q415

**Why does the Temporal API distinguish Instant and PlainDate?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** An instant represents an absolute timeline point while a plain date describes a calendar date without an implied timezone. This avoids converting date-only values into accidental instants.

**Hinglish:** Temporal.Instant exact timeline point hai; PlainDate date without timezone/instant represent karti hai, jaise birthday. Dono ko unnecessarily convert mat karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q416

**What are import attributes intended to communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A module import may include attributes indicating properties such as a JSON module type. Hosts may enforce that interpretation and supported attributes; test deployment tooling.

**Hinglish:** Import attributes loader ko module type jaise JSON indicate karte hain. Host aur toolchain supported attributes determine karte hain.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q417

**Why is JSON module import different from fetch followed by JSON.parse?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Module loading uses host module resolution, module evaluation/caching and import attributes where required. Fetch is a networking API returning a response whose body must be consumed.

**Hinglish:** JSON import module graph/resolution/evaluation rules follow karta hai. fetch response stream se body read/parse karta hai aur caching semantics different hain.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q418

**What does Symbol.dispose express?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A synchronous disposal method for resources participating in explicit resource management. Define cleanup and use supported syntax or an explicit disposal call.

**Hinglish:** Symbol.dispose synchronous resource cleanup protocol ka method key hai. using declarations scope exit par supported disposer call kar sakti hain.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q419

**Why does await using need asynchronous disposal semantics?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It permits awaiting asynchronous cleanup before leaving the scope. This matters when resource closing itself returns a promise; verify feature support.

**Hinglish:** await using async disposal completion ka wait karta hai, useful async resource close operations ke liye. Runtime syntax aur Symbol.asyncDispose support check karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q420

**What is a resizable ArrayBuffer intended to support?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A buffer can have a maximum byte size and change its current length where supported, enabling dynamic binary storage. Views may track length or become out of bounds depending on construction.

**Hinglish:** Resizable ArrayBuffer current byte length ko maximum bound tak adjust karne deta hai. Fixed-length aur length-tracking views resize par differently behave karte hain.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q421

**What is the risk of assuming a typed array's buffer length never changes?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Resizable or growable backing memory can change lengths and view availability. Check supported buffer semantics and ensure operations handle current bounds safely.

**Hinglish:** Resizable/growable buffer view length aur bounds change kar sakta hai. Code fixed initial length assume na kare aur access checks maintain kare.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q422

**What is the purpose of Uint8Array base64 and hex helpers?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Supporting engines can encode/decode raw bytes to common textual representations directly. Such encodings are not encryption and do not conceal sensitive data.

**Hinglish:** Uint8Array hex/base64 methods binary bytes aur text encoding convert karte hain. Encoding encryption nahi, secret bytes conceal nahi karti.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q423

**Why can Error cause improve debugging?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When wrapping a lower-level error, cause preserves the underlying value while providing additional context. Avoid leaking internal details to unauthorized clients.

**Runnable illustration — Error cause chain**

```js
const root = new Error('disk');
const err = new Error('save failed', { cause: root });
return [err.message, err.cause.message];
```

**Expected JSON:**

```json
["save failed","disk"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o106)

**Hinglish:** Error cause wrapped low-level error retain karta hai, high-level context ke saath debugging improving. Public response mein sensitive error details mat expose karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q424

**Why does Error.stack not form a stable machine-readable protocol?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Stack formatting and support vary across engines and hosts. Use explicit error types, codes and context for durable program logic.

**Hinglish:** Error.stack text format engines aur hosts mein differ karta hai. Programmatic error contract stack strings parse karne ki jagah explicit types/codes rakhe.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q425

**What does Math.sumPrecise improve over a simple floating-point loop?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It accumulates an iterable of Number values with less loss caused by mixed magnitudes and cancellation. It still returns a floating-point result, not exact decimal arithmetic. Feature-detect before using it. An empty iterable returns negative zero.

**Hinglish:** Math.sumPrecise varying magnitudes wale Number values ka precision loss kam karta hai. Output still floating point; empty iterable negative zero aur support check karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q426

**How can Iterator.concat connect separate data sources?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It lazily consumes iterables one after another instead of eagerly allocating a concatenated array. Iterators remain single-pass; closing or stopping iteration can release the active iterator.

**Hinglish:** Iterator.concat iterables ko sequentially lazy consume karta hai, full concatenated array nahi banata. First infinite iterable baad wali sequence tak nahi pahunchne dega.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q427

**Why use Error.isError instead of instanceof Error across realms?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The static check recognizes genuine Error objects, including those created in another realm. Prototype impersonation alone does not create an Error object. It is not a test that a value is safe to display.

**Hinglish:** Error.isError real Error object ko realm boundary ke across identify karta hai. instanceof constructor identity pe dependent hai; fake prototype Error brand nahi.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q428

**What does Map.getOrInsert return for an existing key holding undefined?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns the stored undefined rather than adding the proposed default because key presence, not the truthiness of the current value, controls insertion. The ordinary get method alone cannot distinguish this situation from a missing key.

**Hinglish:** Map.getOrInsert existing key present ho toh stored undefined bhi return karta hai. Missing key aur undefined value ko confuse nahi karta.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q429

**How does Map.getOrInsertComputed avoid unnecessary work?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** For an absent key it calls a supplied function to compute the value to insert. When the key is already present it returns the stored value and does not call the function. Avoid reentrant modifications to the same entry unless the semantics are intentional.

**Hinglish:** Map.getOrInsertComputed default function sirf absent key par run karta hai. Expensive computation repeated existing lookup par skip ho sakti hai.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q430

**When is WeakMap.getOrInsertComputed useful?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It can lazily associate metadata with an eligible weak key without a separate presence check. The computed value is not an independent guarantee of the key staying reachable, and the collection still cannot be enumerated.

**Hinglish:** WeakMap.getOrInsertComputed per-object metadata lazily initialize karta hai, bina independent key lifetime guarantee. Existing key par callback skip hota hai.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q431

**How can the third JSON.parse reviver argument help decode a large integer?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** For primitive values newer engines expose original source text through the context argument. When a schema identifies an integer field, parse its original decimal text as BigInt instead of trusting a Number value which may already be rounded.

**Hinglish:** JSON.parse reviver context.source primitive ka original JSON fragment deta hai. Large schema-known integer ko rounded Number ke bajay source se BigInt parse karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q432

**How does JSON.rawJSON change a serialization pipeline?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It makes a validated primitive JSON fragment available for direct insertion during stringification. For instance, a BigInt replacer can supply decimal digits instead of a quoted string. The recipient may still round that number if its own parser uses Number.

**Hinglish:** JSON.rawJSON validated primitive JSON text directly stringify output mein insert karne deta hai. Receiving parser precision support still check karna padega.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q433

**What is Float16Array useful for and what does it sacrifice?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It stores binary16 floating-point values in two bytes each, useful for compact numeric data where supported. It has less range and precision than Float32Array; use the compatible DataView operations for explicit endianness.

**Hinglish:** Float16Array har element 2 bytes mein store karta hai, memory efficient for coarse numeric data. Range aur precision Float32Array se lower hai.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q434

**How do inline RegExp flag modifiers differ from global regex flags?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A modifier group such as (?i:abc) enables case-insensitive matching only within that group. Supported flag changes are scoped rather than applying to the entire expression. Test the syntax via a constructor on older engines.

**Hinglish:** Inline regex modifier group limited portion mein flags enable/disable kar sakta hai, jaise (?i:abc). Entire pattern par global effect nahi.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q435

**Why is Temporal not identical to a Date replacement available everywhere?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Temporal distinguishes concepts such as calendar dates, durations and time-zone-aware timestamps. The rolling specification can contain completed proposals before annual publication; use feature detection or a compatible library and do not assume every engine supports the API.

**Hinglish:** Temporal dates/durations/instants ko separate immutable concepts deta hai, but browser engines mein uniform support nahi. Feature detect ya suitable compatibility library choose karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q436

**What does Math.f16round simulate without storing a typed array?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns the nearest binary16 value represented in a Number, so developers can inspect rounding or precision of half-precision data without an intermediate Float16Array.

**Hinglish:** Math.f16round Number ko binary16 precision tak round karta hai without array allocate kiye. Half-precision data storage se pehle rounding preview useful hai.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)
