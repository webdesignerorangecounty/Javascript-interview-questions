# Testing Debugging

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q373 · What is a unit test?](#q373)
- [Q374 · What is an integration test?](#q374)
- [Q375 · Why test boundary inputs?](#q375)
- [Q376 · What is an assertion in a test suite?](#q376)
- [Q377 · How is a mock distinct from a fake implementation?](#q377)
- [Q378 · Why avoid mocking every dependency?](#q378)
- [Q379 · What is a deterministic test?](#q379)
- [Q380 · How can asynchronous tests be made reliable?](#q380)
- [Q381 · What does a debugger breakpoint help inspect?](#q381)
- [Q382 · How can you debug a thrown error without adding console logs everywhere?](#q382)
- [Q383 · What is a minimal reproducible example?](#q383)
- [Q384 · Why is coverage percent not sufficient for correctness?](#q384)
- [Q385 · What is property-based testing?](#q385)
- [Q386 · What does strict deep equality in Node test utilities compare?](#q386)
- [Q387 · How do you test an expected synchronous exception?](#q387)
- [Q388 · Why use assert.rejects for promises?](#q388)
- [Q389 · How should snapshot tests be updated?](#q389)
- [Q390 · What is linting's role compared with tests?](#q390)
- [Q391 · What does a TypeScript type check guarantee for plain runtime input?](#q391)

## Q373

**What is a unit test?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** A test of a small behavior with controlled inputs and assertions. Keep each test focused so failures point toward a clear contract violation.

**Hinglish:** Unit test small function/component behavior isolated check karta hai, predictable inputs aur assertions ke saath. External dependencies controlled rakho.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q374

**What is an integration test?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It exercises collaboration between components or boundaries such as persistence or HTTP handlers. It catches mismatches that isolated mocks can hide.

**Hinglish:** Integration test collaborating components ka actual interaction verify karta hai, jaise API aur persistence. Unit test pass hone se integration correctness guaranteed nahi.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q375

**Why test boundary inputs?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Off-by-one, empty collections, repeated values, invalid types and extreme sizes frequently expose incorrect assumptions missed by happy-path examples.

**Hinglish:** Boundary inputs empty collection, first/last index, invalid range aur max size bugs expose karte hain. Typical happy path alone enough nahi.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q376

**What is an assertion in a test suite?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** An explicit check that a result or behavior satisfies a contract. A test without meaningful assertions can pass despite incorrect logic.

**Hinglish:** Assertion expected behavior ko actual result se compare karti hai aur mismatch par test fail. Clear meaningful message debugging aasan banata hai.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q377

**How is a mock distinct from a fake implementation?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A mock typically records or specifies interactions; a fake has a working simplified behavior like an in-memory store. Both should match the needed production contract.

**Hinglish:** Mock calls aur expected interaction verify karta hai; fake alternate working simplified implementation provide karta hai. Terminology frameworks mein vary karti hai.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q378

**Why avoid mocking every dependency?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Excessive mocks can merely confirm implementation details and fail to detect real integration regressions. Use boundaries and observable outcomes intentionally.

**Hinglish:** Sab dependencies mock karne se real integration mismatches unnoticed rehte hain. Critical boundary mein real or realistic test bhi rakho.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q379

**What is a deterministic test?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The same relevant inputs and environment produce the same result. Control clocks, randomness and external dependencies when possible.

**Hinglish:** Deterministic test same input/context par repeatable result deta hai. Random/time/network variables controlled ya seeded rakho.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q380

**How can asynchronous tests be made reliable?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Await the operation or use an explicit completion signal; avoid arbitrary sleeps and ensure rejected promises fail the test. Clean up timers and listeners afterward.

**Hinglish:** Async test completion await karo, arbitrary sleeps ke bajay observable condition/fake timer use karo, timeout aur cleanup define karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q381

**What does a debugger breakpoint help inspect?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It pauses execution at a chosen location, allowing call stack, scope and value inspection. Conditional breakpoints narrow repetitive code to relevant cases.

**Hinglish:** Breakpoint execution pause karke current variables, call stack aur scope inspect karne deta hai. Step-through se bug ka exact point samajh aata hai.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q382

**How can you debug a thrown error without adding console logs everywhere?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Enable pause on exceptions selectively and inspect the stack and local variables at the throw. Reproduce with minimal input to reduce noise.

**Hinglish:** Debugger pause-on-exceptions thrown point aur stack reveal kar sakta hai. Source maps original code locations dikhane mein help karte hain.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q383

**What is a minimal reproducible example?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The smallest runnable program and environment description that still exhibits the issue. Removing unrelated code makes diagnosis and regression testing easier.

**Hinglish:** Minimal reproducible example irrelevant code remove karke bug recreate karta hai. Exact input, expected/actual result aur runtime version report karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q384

**Why is coverage percent not sufficient for correctness?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Coverage shows executed code locations, not whether assertions are correct, boundaries explored or behavior requirements met. Pair it with purposeful test cases.

**Hinglish:** Coverage sirf executed lines/branches ka indicator hai, correctness assertions ki quality nahi. Boundary, state, errors aur multi-step flows separately test karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q385

**What is property-based testing?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Generate many inputs and assert a broad invariant, such as sorting preserving the multiset. Useful for detecting overlooked cases; use reproducible failing seeds.

**Hinglish:** Property-based testing many generated inputs par invariant check karta hai, jaise sorting output nondecreasing. Failure shrink karke simpler counterexample mil sakta hai.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q386

**What does strict deep equality in Node test utilities compare?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It recursively compares supported structures under documented strict semantics, unlike === reference identity. Consult the current assert docs for edge cases and prototype handling.

**Hinglish:** Node strict deep comparison nested values aur type/prototype-relevant details check karta hai. Equality contracts built-in type behavior ke hisab se read karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q387

**How do you test an expected synchronous exception?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Wrap the action in an assertion expecting a throw, matching the relevant constructor or documented property. Do not match fragile error wording unless it is part of the contract.

**Hinglish:** assert.throws ko function reference do jo expected error throw kare. Function pehle execute kar doge toh assertion exception observe nahi karegi.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q388

**Why use assert.rejects for promises?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It waits for rejection and validates the failure. A synchronous throws assertion won't capture a later async rejection.

**Hinglish:** assert.rejects async promise rejection await karke check karta hai. assert.throws promise ke future rejection ko synchronous throw ki tarah nahi pakadta.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q389

**How should snapshot tests be updated?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Inspect changes against what users should see, then approve the updated expected artifact. Blind snapshot updates can conceal regressions.

**Hinglish:** Snapshot diffs inspect karo aur intentional changes only approve karo. Blind regeneration real regressions hide kar sakti hai.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q390

**What is linting's role compared with tests?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Linting statically reports selected code patterns and mistakes. Runtime tests exercise behavior; neither alone establishes full correctness.

**Hinglish:** Lint static problematic code patterns identify karta hai; tests runtime behavior verify karte hain. Dono complementary hain, complete correctness guarantee nahi.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q391

**What does a TypeScript type check guarantee for plain runtime input?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It catches compatible source-level type problems but emitted JavaScript cannot assume external values conform. Validate input at runtime boundaries.

**Hinglish:** TypeScript type checks compile-time assumptions enforce karta hai. JSON/network/user data runtime validate nahi hota automatically; schema checks required.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)
