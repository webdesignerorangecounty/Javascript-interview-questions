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

**Why it matters / practical detail:** A unit test exercises a small behavior in isolation, for example a pure discount calculation with fixed inputs. Mock only the dependencies needed to keep the contract independent.

**Hinglish:** Unit test small function/component behavior isolated check karta hai, predictable inputs aur assertions ke saath. External dependencies controlled rakho.

**Example se samjho:** Unit test small isolated behavior check karta hai, jaise pure calculation fixed input. Sirf necessary dependencies mock karo, implementation details par overfit na karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q374

**What is an integration test?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It exercises collaboration between components or boundaries such as persistence or HTTP handlers. It catches mismatches that isolated mocks can hide.

**Why it matters / practical detail:** Integration tests check whether components communicate correctly across a boundary, such as request serialization and database persistence. They complement rather than replace quick isolated tests.

**Hinglish:** Integration test collaborating components ka actual interaction verify karta hai, jaise API aur persistence. Unit test pass hone se integration correctness guaranteed nahi.

**Example se samjho:** Integration test components ke actual interaction contract ko check karta hai, jaise API serialization/database save. Unit tests ke saath combine karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q375

**Why test boundary inputs?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Off-by-one, empty collections, repeated values, invalid types and extreme sizes frequently expose incorrect assumptions missed by happy-path examples.

**Why it matters / practical detail:** Boundary values often expose off-by-one errors, empty-collection assumptions and invalid range handling that normal examples miss. Design tests around contract edges, not just random inputs.

**Hinglish:** Boundary inputs empty collection, first/last index, invalid range aur max size bugs expose karte hain. Typical happy path alone enough nahi.

**Example se samjho:** Boundary cases empty list, max/min aur off-by-one defects catch karte hain. Random samples ke saath exact contract edge tests bhi rakho.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q376

**What is an assertion in a test suite?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** An explicit check that a result or behavior satisfies a contract. A test without meaningful assertions can pass despite incorrect logic.

**Why it matters / practical detail:** An assertion compares an observed value or behavior with an independently specified expectation. A test that merely executes code without a meaningful assertion can pass despite incorrect behavior.

**Hinglish:** Assertion expected behavior ko actual result se compare karti hai aur mismatch par test fail. Clear meaningful message debugging aasan banata hai.

**Example se samjho:** Assertion actual result ko expected behavior se compare karti hai. Sirf code execute karke test pass hona correctness ka evidence nahi.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q377

**How is a mock distinct from a fake implementation?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A mock typically records or specifies interactions; a fake has a working simplified behavior like an in-memory store. Both should match the needed production contract.

**Why it matters / practical detail:** A mock verifies an interaction with specified arguments, while a fake implements simplified working behavior, such as an in-memory repository. Choose based on the behavior being tested.

**Hinglish:** Mock calls aur expected interaction verify karta hai; fake alternate working simplified implementation provide karta hai. Terminology frameworks mein vary karti hai.

**Example se samjho:** Mock interaction verify kar sakta hai; fake simplified working dependency deta hai. Test ko effect verify karna hai ya realistic behavior, uske hisab se choose karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q378

**Why avoid mocking every dependency?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Excessive mocks can merely confirm implementation details and fail to detect real integration regressions. Use boundaries and observable outcomes intentionally.

**Why it matters / practical detail:** Excessive mocking can cause tests to pass against imagined interfaces while actual integration fails. Mock expensive or unstable boundaries selectively and retain tests of real contracts.

**Hinglish:** Sab dependencies mock karne se real integration mismatches unnoticed rehte hain. Critical boundary mein real or realistic test bhi rakho.

**Example se samjho:** Har dependency mock karne se test imagined contract par pass ho sakta hai, real integration fail. Unstable boundaries mock karo aur real contract tests bhi rakho.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q379

**What is a deterministic test?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The same relevant inputs and environment produce the same result. Control clocks, randomness and external dependencies when possible.

**Why it matters / practical detail:** A deterministic test produces the same result for identical code and inputs, without relying on uncontrolled time, random numbers or network state. Control these dependencies explicitly.

**Hinglish:** Deterministic test same input/context par repeatable result deta hai. Random/time/network variables controlled ya seeded rakho.

**Example se samjho:** Deterministic test fixed inputs par same result deta hai. Time/randomness/network uncontrolled na rakho, injectable test values use karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q380

**How can asynchronous tests be made reliable?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Await the operation or use an explicit completion signal; avoid arbitrary sleeps and ensure rejected promises fail the test. Clean up timers and listeners afterward.

**Why it matters / practical detail:** Await asynchronous completion or return its promise to the test runner. Use controlled delays or observable conditions rather than arbitrary sleeps that hide races.

**Hinglish:** Async test completion await karo, arbitrary sleeps ke bajay observable condition/fake timer use karo, timeout aur cleanup define karo.

**Example se samjho:** Async test completion ko await/return karo. Random sleep reliable nahi, actual condition ya controlled clock se timing test karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q381

**What does a debugger breakpoint help inspect?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It pauses execution at a chosen location, allowing call stack, scope and value inspection. Conditional breakpoints narrow repetitive code to relevant cases.

**Why it matters / practical detail:** A breakpoint pauses execution so you can inspect locals, stack and the next statement without changing the program. Use conditional breakpoints when an issue occurs only for a particular input.

**Hinglish:** Breakpoint execution pause karke current variables, call stack aur scope inspect karne deta hai. Step-through se bug ka exact point samajh aata hai.

**Example se samjho:** Breakpoint execution pause karke locals aur call stack inspect karne deta hai. Specific input par bug ho toh conditional breakpoint rakho.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q382

**How can you debug a thrown error without adding console logs everywhere?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Enable pause on exceptions selectively and inspect the stack and local variables at the throw. Reproduce with minimal input to reduce noise.

**Why it matters / practical detail:** Pause-on-exceptions can stop at the original throw site, even before a surrounding handler obscures the stack. Inspect the failing input and call chain first.

**Hinglish:** Debugger pause-on-exceptions thrown point aur stack reveal kar sakta hai. Source maps original code locations dikhane mein help karte hain.

**Example se samjho:** Pause on exception original throw point par stop kar sakta hai. Handler catch karne se pehle input aur call stack inspect karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q383

**What is a minimal reproducible example?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The smallest runnable program and environment description that still exhibits the issue. Removing unrelated code makes diagnosis and regression testing easier.

**Why it matters / practical detail:** A minimal reproducer removes unrelated frameworks, files and data until the failure is visible with the fewest necessary steps. Include actual and expected behavior and runtime version.

**Hinglish:** Minimal reproducible example irrelevant code remove karke bug recreate karta hai. Exact input, expected/actual result aur runtime version report karo.

**Example se samjho:** Minimal reproducer mein unrelated framework/data hata kar exact issue chhote steps mein dikhate hain. Expected/actual result aur runtime version mention karo.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q384

**Why is coverage percent not sufficient for correctness?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Coverage shows executed code locations, not whether assertions are correct, boundaries explored or behavior requirements met. Pair it with purposeful test cases.

**Why it matters / practical detail:** Coverage reports which lines or branches were exercised, not whether assertions were meaningful. A fully covered function can still implement the wrong requirements.

**Hinglish:** Coverage sirf executed lines/branches ka indicator hai, correctness assertions ki quality nahi. Boundary, state, errors aur multi-step flows separately test karo.

**Example se samjho:** Coverage code execute hone ka measure hai, correct assertion ka proof nahi. 100% coverage ke bawajood wrong business behavior ho sakta hai.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q385

**What is property-based testing?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Generate many inputs and assert a broad invariant, such as sorting preserving the multiset. Useful for detecting overlooked cases; use reproducible failing seeds.

**Why it matters / practical detail:** Property-based testing generates inputs to check invariants such as sorting preserving elements and nondecreasing order. Include a seed or shrunk failing example for reproduction.

**Hinglish:** Property-based testing many generated inputs par invariant check karta hai, jaise sorting output nondecreasing. Failure shrink karke simpler counterexample mil sakta hai.

**Example se samjho:** Generated inputs par invariant check karo. Seed ya minimized failing input save karo taaki bug reproduce ho.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q386

**What does strict deep equality in Node test utilities compare?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It recursively compares supported structures under documented strict semantics, unlike === reference identity. Consult the current assert docs for edge cases and prototype handling.

**Why it matters / practical detail:** Strict deep equality recursively compares supported structures and important primitive differences. Domain equality may intentionally ignore particular fields or ordering, which requires explicit rules.

**Hinglish:** Node strict deep comparison nested values aur type/prototype-relevant details check karta hai. Equality contracts built-in type behavior ke hisab se read karo.

**Example se samjho:** deepStrictEqual nested values strict rules se compare karta hai. Domain equality mein ignored fields/order ho sakta hai, uske liye explicit contract chahiye.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q387

**How do you test an expected synchronous exception?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Wrap the action in an assertion expecting a throw, matching the relevant constructor or documented property. Do not match fragile error wording unless it is part of the contract.

**Why it matters / practical detail:** Pass the throwing operation as a function to assert.throws so the assertion can observe it. Invoking it beforehand lets the exception escape the assertion boundary.

**Hinglish:** assert.throws ko function reference do jo expected error throw kare. Function pehle execute kar doge toh assertion exception observe nahi karegi.

**Example se samjho:** assert.throws ko callable do; function pehle execute karke result pass karoge toh exception assertion ke bahar aa jayega.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q388

**Why use assert.rejects for promises?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It waits for rejection and validates the failure. A synchronous throws assertion won't capture a later async rejection.

**Why it matters / practical detail:** Assert.rejects observes a promise's rejection instead of a synchronous exception. Await or return it so the runner waits for the intended failure.

**Hinglish:** assert.rejects async promise rejection await karke check karta hai. assert.throws promise ke future rejection ko synchronous throw ki tarah nahi pakadta.

**Example se samjho:** Promise rejection ke liye assert.rejects use karo aur await/return karo. Warna test asynchronous assertion finish hone se pehle end ho sakta hai.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q389

**How should snapshot tests be updated?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Inspect changes against what users should see, then approve the updated expected artifact. Blind snapshot updates can conceal regressions.

**Why it matters / practical detail:** Review snapshot diffs against the intended change before accepting them. Updating snapshots merely to make a failing test green can preserve regressions as expected output.

**Hinglish:** Snapshot diffs inspect karo aur intentional changes only approve karo. Blind regeneration real regressions hide kar sakti hai.

**Example se samjho:** Snapshot diff ko intended behavior se compare karo. Sirf green test ke liye update karna regression ko expected bana sakta hai.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q390

**What is linting's role compared with tests?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Linting statically reports selected code patterns and mistakes. Runtime tests exercise behavior; neither alone establishes full correctness.

**Why it matters / practical detail:** Linting detects suspicious static patterns or style rules without running the application. Tests exercise behavior on concrete inputs, so both catch different failures.

**Hinglish:** Lint static problematic code patterns identify karta hai; tests runtime behavior verify karte hain. Dono complementary hain, complete correctness guarantee nahi.

**Example se samjho:** Linter static patterns/style check karta hai, tests actual behavior exercise karte hain. Dono complementary hain.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)

---

## Q391

**What does a TypeScript type check guarantee for plain runtime input?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It catches compatible source-level type problems but emitted JavaScript cannot assume external values conform. Validate input at runtime boundaries.

**Why it matters / practical detail:** TypeScript checks source types, but a type assertion on external JSON does not validate its runtime shape. Perform explicit parsing and validation at the boundary.

**Hinglish:** TypeScript type checks compile-time assumptions enforce karta hai. JSON/network/user data runtime validate nahi hota automatically; schema checks required.

**Example se samjho:** TypeScript compile-time type check karta hai, incoming JSON runtime validate nahi karta. Boundary par schema parsing chahiye.

</details>

[Back to chapter](#testing-debugging) · [All topics](../README.md#interview-theory)
