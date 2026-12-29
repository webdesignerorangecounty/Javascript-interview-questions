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

A test of a small behavior with controlled inputs and assertions. Keep each test focused so failures point toward a clear contract violation.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q374

**What is an integration test?**

Level: Intermediate

<details><summary>Interview answer</summary>

It exercises collaboration between components or boundaries such as persistence or HTTP handlers. It catches mismatches that isolated mocks can hide.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q375

**Why test boundary inputs?**

Level: Intermediate

<details><summary>Interview answer</summary>

Off-by-one, empty collections, repeated values, invalid types and extreme sizes frequently expose incorrect assumptions missed by happy-path examples.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q376

**What is an assertion in a test suite?**

Level: Intermediate

<details><summary>Interview answer</summary>

An explicit check that a result or behavior satisfies a contract. A test without meaningful assertions can pass despite incorrect logic.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q377

**How is a mock distinct from a fake implementation?**

Level: Intermediate

<details><summary>Interview answer</summary>

A mock typically records or specifies interactions; a fake has a working simplified behavior like an in-memory store. Both should match the needed production contract.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q378

**Why avoid mocking every dependency?**

Level: Intermediate

<details><summary>Interview answer</summary>

Excessive mocks can merely confirm implementation details and fail to detect real integration regressions. Use boundaries and observable outcomes intentionally.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q379

**What is a deterministic test?**

Level: Intermediate

<details><summary>Interview answer</summary>

The same relevant inputs and environment produce the same result. Control clocks, randomness and external dependencies when possible.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q380

**How can asynchronous tests be made reliable?**

Level: Advanced

<details><summary>Interview answer</summary>

Await the operation or use an explicit completion signal; avoid arbitrary sleeps and ensure rejected promises fail the test. Clean up timers and listeners afterward.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q381

**What does a debugger breakpoint help inspect?**

Level: Intermediate

<details><summary>Interview answer</summary>

It pauses execution at a chosen location, allowing call stack, scope and value inspection. Conditional breakpoints narrow repetitive code to relevant cases.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q382

**How can you debug a thrown error without adding console logs everywhere?**

Level: Intermediate

<details><summary>Interview answer</summary>

Enable pause on exceptions selectively and inspect the stack and local variables at the throw. Reproduce with minimal input to reduce noise.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q383

**What is a minimal reproducible example?**

Level: Intermediate

<details><summary>Interview answer</summary>

The smallest runnable program and environment description that still exhibits the issue. Removing unrelated code makes diagnosis and regression testing easier.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q384

**Why is coverage percent not sufficient for correctness?**

Level: Intermediate

<details><summary>Interview answer</summary>

Coverage shows executed code locations, not whether assertions are correct, boundaries explored or behavior requirements met. Pair it with purposeful test cases.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q385

**What is property-based testing?**

Level: Advanced

<details><summary>Interview answer</summary>

Generate many inputs and assert a broad invariant, such as sorting preserving the multiset. Useful for detecting overlooked cases; use reproducible failing seeds.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q386

**What does strict deep equality in Node test utilities compare?**

Level: Intermediate

<details><summary>Interview answer</summary>

It recursively compares supported structures under documented strict semantics, unlike === reference identity. Consult the current assert docs for edge cases and prototype handling.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q387

**How do you test an expected synchronous exception?**

Level: Intermediate

<details><summary>Interview answer</summary>

Wrap the action in an assertion expecting a throw, matching the relevant constructor or documented property. Do not match fragile error wording unless it is part of the contract.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q388

**Why use assert.rejects for promises?**

Level: Intermediate

<details><summary>Interview answer</summary>

It waits for rejection and validates the failure. A synchronous throws assertion won't capture a later async rejection.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q389

**How should snapshot tests be updated?**

Level: Advanced

<details><summary>Interview answer</summary>

Inspect changes against what users should see, then approve the updated expected artifact. Blind snapshot updates can conceal regressions.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q390

**What is linting's role compared with tests?**

Level: Intermediate

<details><summary>Interview answer</summary>

Linting statically reports selected code patterns and mistakes. Runtime tests exercise behavior; neither alone establishes full correctness.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q391

**What does a TypeScript type check guarantee for plain runtime input?**

Level: Intermediate

<details><summary>Interview answer</summary>

It catches compatible source-level type problems but emitted JavaScript cannot assume external values conform. Validate input at runtime boundaries.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)
