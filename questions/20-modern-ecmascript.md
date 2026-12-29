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
