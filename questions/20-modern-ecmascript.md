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

**Why it matters / practical detail:** The edition designates an annual standardized revision, not a guarantee that every browser and server implements every feature. Separate edition status from actual runtime support.

**Hinglish:** ECMAScript 2026 annual specification edition ka naam hai, runtime package version nahi. Living draft next edition ke completed changes include kar sakta hai.

**Example se samjho:** ECMAScript year annual standard edition batata hai, sab engine APIs immediately supported hone ki guarantee nahi. Compatibility separately check karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q413

**How should a reader classify TC39 proposals before using them?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Look at the official proposal stage and annual specification inclusion. A stage 4 feature is completed, but real engine support is a separate compatibility question.

**Why it matters / practical detail:** Proposal stage reflects standardization maturity rather than broad deployability. Check TC39 status and target engine support before recommending a feature for production.

**Hinglish:** TC39 proposal stage aur annual inclusion separate check karo. Stage 4 finalized proposal hai, but engine support independently verify karo.

**Example se samjho:** TC39 proposal stage standardization progress batata hai. Production use se pehle final status aur target engine compatibility verify karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q414

**What is the benefit of feature detection for new methods?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Checking that a capability exists enables a compatible fallback on older runtimes. Avoid guessing support by user-agent string or assuming specification publication equals browser availability.

**Why it matters / practical detail:** Feature detection checks whether the needed API exists in the actual runtime instead of inferring support from a user-agent string. Provide a compatible fallback or report missing functionality.

**Hinglish:** New API ke before typeof/capability check fallback choose karne deta hai. User-agent guessing aur published spec ko universal support mat samjho.

**Example se samjho:** Feature detection actual method availability check karta hai, browser/version guess nahi. Missing ho toh appropriate fallback ya clear unavailable message do.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q415

**Why does the Temporal API distinguish Instant and PlainDate?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** An instant represents an absolute timeline point while a plain date describes a calendar date without an implied timezone. This avoids converting date-only values into accidental instants.

**Why it matters / practical detail:** An Instant identifies a precise timeline moment; PlainDate represents a calendar date without time or zone. Distinction prevents a birthday accidentally shifting due to time-zone conversion.

**Hinglish:** Temporal.Instant exact timeline point hai; PlainDate date without timezone/instant represent karti hai, jaise birthday. Dono ko unnecessarily convert mat karo.

**Example se samjho:** Instant exact timeline moment hai, PlainDate calendar date without zone/time. Birthday jaisi date ko timezone conversion se wrong day par shift hone se bachao.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q416

**What are import attributes intended to communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A module import may include attributes indicating properties such as a JSON module type. Hosts may enforce that interpretation and supported attributes; test deployment tooling.

**Why it matters / practical detail:** Import attributes communicate information such as an expected resource type to the module loader. They do not make arbitrary file formats universally supported by hosts.

**Hinglish:** Import attributes loader ko module type jaise JSON indicate karte hain. Host aur toolchain supported attributes determine karte hain.

**Example se samjho:** Import attributes module loader ko intended resource type batate hain. Har file format automatically importable nahi, host support check karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q417

**Why is JSON module import different from fetch followed by JSON.parse?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Module loading uses host module resolution, module evaluation/caching and import attributes where required. Fetch is a networking API returning a response whose body must be consumed.

**Why it matters / practical detail:** A JSON module participates in module loading and may expose shared imported data; fetch parses an ordinary runtime response. Do not assume each imported value is a fresh independent object.

**Hinglish:** JSON import module graph/resolution/evaluation rules follow karta hai. fetch response stream se body read/parse karta hai aur caching semantics different hain.

**Example se samjho:** JSON module module graph se load hota hai, fetch runtime response parse karta hai. Imported object shared ho sakta hai, per-call fresh data assume mat karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q418

**What does Symbol.dispose express?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A synchronous disposal method for resources participating in explicit resource management. Define cleanup and use supported syntax or an explicit disposal call.

**Why it matters / practical detail:** An object exposes cleanup under Symbol.dispose so using can perform disposal at scope exit. The method must actually release the intended resource.

**Hinglish:** Symbol.dispose synchronous resource cleanup protocol ka method key hai. using declarations scope exit par supported disposer call kar sakti hain.

**Example se samjho:** Symbol.dispose resource cleanup protocol define karta hai. using scope end par method call kar sakta hai; real cleanup implement karna zaroori hai.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q419

**Why does await using need asynchronous disposal semantics?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It permits awaiting asynchronous cleanup before leaving the scope. This matters when resource closing itself returns a promise; verify feature support.

**Why it matters / practical detail:** Some cleanup operations must await asynchronous work, such as releasing a remote resource. Await using incorporates asynchronous disposal into scope exit.

**Hinglish:** await using async disposal completion ka wait karta hai, useful async resource close operations ke liye. Runtime syntax aur Symbol.asyncDispose support check karo.

**Example se samjho:** Asynchronous cleanup mein release promise wait karni pad sakti hai. await using scope exit ke dauran async disposal await karta hai.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q420

**What is a resizable ArrayBuffer intended to support?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A buffer can have a maximum byte size and change its current length where supported, enabling dynamic binary storage. Views may track length or become out of bounds depending on construction.

**Why it matters / practical detail:** Resizable ArrayBuffer adapts capacity within a configured maximum without replacement allocation for every size change. Its views may be length-tracking or fixed length.

**Hinglish:** Resizable ArrayBuffer current byte length ko maximum bound tak adjust karne deta hai. Fixed-length aur length-tracking views resize par differently behave karte hain.

**Example se samjho:** Resizable buffer max capacity ke andar size change kar sakta hai. Views length-tracking ya fixed length ho sakte hain, constructor details check karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q421

**What is the risk of assuming a typed array's buffer length never changes?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Resizable or growable backing memory can change lengths and view availability. Check supported buffer semantics and ensure operations handle current bounds safely.

**Why it matters / practical detail:** When a resizable buffer shrinks, a fixed-length view can become out of bounds while a length-tracking view changes visible size. Recheck assumptions before indexing dynamic buffers.

**Hinglish:** Resizable/growable buffer view length aur bounds change kar sakta hai. Code fixed initial length assume na kare aur access checks maintain kare.

**Example se samjho:** Buffer shrink hone par view out-of-bounds ya length change ho sakti hai. Index use karne se pehle actual buffer state check karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q422

**What is the purpose of Uint8Array base64 and hex helpers?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Supporting engines can encode/decode raw bytes to common textual representations directly. Such encodings are not encryption and do not conceal sensitive data.

**Why it matters / practical detail:** Direct byte encoding helpers avoid converting arbitrary binary data through ordinary text strings. Validate encoded input and runtime support when parsing network or storage data.

**Hinglish:** Uint8Array hex/base64 methods binary bytes aur text encoding convert karte hain. Encoding encryption nahi, secret bytes conceal nahi karti.

**Example se samjho:** Base64/hex helpers bytes directly encode/decode karte hain, text-string conversion se binary corruption avoid hoti hai. Input validity aur compatibility check karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q423

**Why can Error cause improve debugging?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When wrapping a lower-level error, cause preserves the underlying value while providing additional context. Avoid leaking internal details to unauthorized clients.

**Why it matters / practical detail:** An error cause adds domain context without losing the underlying failure, helping higher layers explain what failed. Avoid exposing private or internal details to users.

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

**Example se samjho:** Error cause se higher layer meaningful context de sakti hai aur original failure preserve hota hai. User-facing message mein sensitive/internal detail expose mat karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q424

**Why does Error.stack not form a stable machine-readable protocol?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Stack formatting and support vary across engines and hosts. Use explicit error types, codes and context for durable program logic.

**Why it matters / practical detail:** Stack trace formats vary by engine, build settings and source maps. Use explicit error codes and structured metadata for automation rather than parsing stack strings.

**Hinglish:** Error.stack text format engines aur hosts mein differ karta hai. Programmatic error contract stack strings parse karne ki jagah explicit types/codes rakhe.

**Example se samjho:** Stack formatting engine/build par vary karta hai. Automated decisions ke liye structured code/metadata use karo, stack parsing par depend mat karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q425

**What does Math.sumPrecise improve over a simple floating-point loop?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It accumulates an iterable of Number values with less loss caused by mixed magnitudes and cancellation. It still returns a floating-point result, not exact decimal arithmetic. Feature-detect before using it. An empty iterable returns negative zero.

**Why it matters / practical detail:** Summing very large and tiny values can lose information through repeated rounding. More precise summation reduces accumulated error, but floating-point representation still has limits.

**Hinglish:** Math.sumPrecise varying magnitudes wale Number values ka precision loss kam karta hai. Output still floating point; empty iterable negative zero aur support check karo.

**Example se samjho:** Large aur tiny numbers add karte waqt rounding se information lose ho sakti hai. sumPrecise accumulated error reduce karta hai, infinite precision guarantee nahi.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q426

**How can Iterator.concat connect separate data sources?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It lazily consumes iterables one after another instead of eagerly allocating a concatenated array. Iterators remain single-pass; closing or stopping iteration can release the active iterator.

**Why it matters / practical detail:** Iterator concatenation consumes sources sequentially without materializing a combined array. The sequence still follows iterator lifecycle and should close when necessary.

**Hinglish:** Iterator.concat iterables ko sequentially lazy consume karta hai, full concatenated array nahi banata. First infinite iterable baad wali sequence tak nahi pahunchne dega.

**Example se samjho:** Iterator.concat multiple sequences lazily consume kar sakta hai bina combined huge array. Iterator cleanup aur runtime support dhyan mein rakho.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q427

**Why use Error.isError instead of instanceof Error across realms?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The static check recognizes genuine Error objects, including those created in another realm. Prototype impersonation alone does not create an Error object. It is not a test that a value is safe to display.

**Why it matters / practical detail:** An Error from another realm may fail instanceof against the current constructor because prototype identities differ. A dedicated brand check avoids that dependence where supported.

**Hinglish:** Error.isError real Error object ko realm boundary ke across identify karta hai. instanceof constructor identity pe dependent hai; fake prototype Error brand nahi.

**Example se samjho:** Dusre realm ka Error current constructor ke instanceof mein fail ho sakta hai. Supported brand check realm-independent identification deta hai.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q428

**What does Map.getOrInsert return for an existing key holding undefined?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns the stored undefined rather than adding the proposed default because key presence, not the truthiness of the current value, controls insertion. The ordinary get method alone cannot distinguish this situation from a missing key.

**Why it matters / practical detail:** A present key storing undefined is different from a missing key, so getOrInsert returns its stored undefined. Use has when presence itself is significant.

**Hinglish:** Map.getOrInsert existing key present ho toh stored undefined bhi return karta hai. Missing key aur undefined value ko confuse nahi karta.

**Example se samjho:** Map mein key present aur value undefined ho sakti hai. getOrInsert fallback insert nahi karta; presence ke liye has check hai.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q429

**How does Map.getOrInsertComputed avoid unnecessary work?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** For an absent key it calls a supplied function to compute the value to insert. When the key is already present it returns the stored value and does not call the function. Avoid reentrant modifications to the same entry unless the semantics are intentional.

**Why it matters / practical detail:** The computed variant calls a factory only for an insertion, avoiding expensive computation for an existing entry. Keep factory side effects intentional.

**Hinglish:** Map.getOrInsertComputed default function sirf absent key par run karta hai. Expensive computation repeated existing lookup par skip ho sakti hai.

**Example se samjho:** getOrInsertComputed factory sirf missing key par chalata hai, existing ke liye calculation bachta hai. Factory side effect deliberate rakho.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q430

**When is WeakMap.getOrInsertComputed useful?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It can lazily associate metadata with an eligible weak key without a separate presence check. The computed value is not an independent guarantee of the key staying reachable, and the collection still cannot be enumerated.

**Why it matters / practical detail:** Lazy creation of per-instance metadata avoids preparing unused records, while weak ownership permits collection of unreachable instances. It is not a general string-keyed cache.

**Hinglish:** WeakMap.getOrInsertComputed per-object metadata lazily initialize karta hai, bina independent key lifetime guarantee. Existing key par callback skip hota hai.

**Example se samjho:** WeakMap getOrInsertComputed instance metadata lazily initialize karta hai; weak key retain nahi karti. String-key cache ka replacement nahi.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q431

**How can the third JSON.parse reviver argument help decode a large integer?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** For primitive values newer engines expose original source text through the context argument. When a schema identifies an integer field, parse its original decimal text as BigInt instead of trusting a Number value which may already be rounded.

**Why it matters / practical detail:** A numeric parse may already round a large integer before a reviver sees the Number. When source text is available, parse that token deliberately into BigInt if the schema requires exact precision.

**Hinglish:** JSON.parse reviver context.source primitive ka original JSON fragment deta hai. Large schema-known integer ko rounded Number ke bajay source se BigInt parse karo.

**Example se samjho:** JSON parse Number banate waqt large integer round ho sakta hai. Reviver source token mile toh schema ke according exact BigInt parse karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q432

**How does JSON.rawJSON change a serialization pipeline?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It makes a validated primitive JSON fragment available for direct insertion during stringification. For instance, a BigInt replacer can supply decimal digits instead of a quoted string. The recipient may still round that number if its own parser uses Number.

**Why it matters / practical detail:** Raw JSON can preserve a validated serialized token rather than adding string quotes. Accept only tokens conforming to the intended JSON and trust boundary.

**Hinglish:** JSON.rawJSON validated primitive JSON text directly stringify output mein insert karne deta hai. Receiving parser precision support still check karna padega.

**Example se samjho:** Raw JSON valid token ko extra quote lagaye bina serialization mein preserve karta hai. Sirf correctly validated token use karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q433

**What is Float16Array useful for and what does it sacrifice?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It stores binary16 floating-point values in two bytes each, useful for compact numeric data where supported. It has less range and precision than Float32Array; use the compatible DataView operations for explicit endianness.

**Why it matters / practical detail:** Float16Array halves per-element storage relative to Float32Array, but sacrifices precision and range. Quantify numeric error before selecting it for memory or binary interchange.

**Hinglish:** Float16Array har element 2 bytes mein store karta hai, memory efficient for coarse numeric data. Range aur precision Float32Array se lower hai.

**Example se samjho:** Float16Array kam bytes use karti hai, par precision aur range kam hoti hai. Workload ke required error tolerance check karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q434

**How do inline RegExp flag modifiers differ from global regex flags?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A modifier group such as (?i:abc) enables case-insensitive matching only within that group. Supported flag changes are scoped rather than applying to the entire expression. Test the syntax via a constructor on older engines.

**Why it matters / practical detail:** Inline modifiers let a specific subpattern enable or disable supported flags without changing the entire expression. Verify target runtime syntax support.

**Hinglish:** Inline regex modifier group limited portion mein flags enable/disable kar sakta hai, jaise (?i:abc). Entire pattern par global effect nahi.

**Example se samjho:** Inline regex modifiers specific subpattern ke flags control karte hain, poori regex ka behavior change nahi. Engine syntax support verify karo.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q435

**Why is Temporal not identical to a Date replacement available everywhere?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Temporal distinguishes concepts such as calendar dates, durations and time-zone-aware timestamps. The rolling specification can contain completed proposals before annual publication; use feature detection or a compatible library and do not assume every engine supports the API.

**Why it matters / practical detail:** Temporal offers separate types for date-only, time-zone-aware and instant calculations; Date remains a distinct API. Production code may need feature detection or a compatibility strategy.

**Hinglish:** Temporal dates/durations/instants ko separate immutable concepts deta hai, but browser engines mein uniform support nahi. Feature detect ya suitable compatibility library choose karo.

**Example se samjho:** Temporal multiple domain-specific types deta hai, Date separate API hai. Sab browsers mein available assume mat karo; compatibility plan rakho.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)

---

## Q436

**What does Math.f16round simulate without storing a typed array?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns the nearest binary16 value represented in a Number, so developers can inspect rounding or precision of half-precision data without an intermediate Float16Array.

**Why it matters / practical detail:** F16round rounds a Number to a representable half-precision value and returns it as a Number. It previews precision loss without actual typed-array allocation.

**Hinglish:** Math.f16round Number ko binary16 precision tak round karta hai without array allocate kiye. Half-precision data storage se pehle rounding preview useful hai.

**Example se samjho:** Math.f16round half-precision rounding simulate karta hai par return Number hota hai. Actual Float16Array allocation nahi hoti.

</details>

[Back to chapter](#modern-ecmascript) · [All topics](../README.md#interview-theory)
