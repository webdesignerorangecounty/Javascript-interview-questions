# Promises Async

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q189 · What three states does a promise have?](#q189)
- [Q190 · What does it mean for a promise to be resolved but still pending?](#q190)
- [Q191 · Does calling the Promise constructor defer its executor?](#q191)
- [Q192 · Why does then always return a new promise?](#q192)
- [Q193 · What does catch actually handle?](#q193)
- [Q194 · How does finally influence settlement?](#q194)
- [Q195 · How are thenables assimilated?](#q195)
- [Q196 · What is Promise.all's ordering contract?](#q196)
- [Q197 · When is Promise.allSettled the better choice?](#q197)
- [Q198 · What does Promise.race resolve on?](#q198)
- [Q199 · How does Promise.any treat rejection?](#q199)
- [Q200 · What is Promise.withResolvers useful for?](#q200)
- [Q201 · What does Promise.try simplify?](#q201)
- [Q202 · What does an async function always return?](#q202)
- [Q203 · What happens at an await expression?](#q203)
- [Q204 · How should errors be handled across await calls?](#q204)
- [Q205 · Why can sequential await calls waste time?](#q205)
- [Q206 · Why can Promise.all launch too many requests?](#q206)
- [Q207 · What is cooperative cancellation?](#q207)
- [Q208 · What does AbortController.abort communicate?](#q208)
- [Q209 · How can you prevent a stale fetch response from replacing newer state?](#q209)
- [Q210 · Why should asynchronous retry have limits and backoff?](#q210)
- [Q211 · What is a promise rejection that isn't handled?](#q211)
- [Q212 · What is a deferred-value wrapper's principal risk?](#q212)
- [Q213 · How does an asynchronous generator differ from an async function?](#q213)

## Q189

**What three states does a promise have?**

Level: Beginner

<details><summary>Interview answer</summary>

Pending, fulfilled or rejected. Fulfilled and rejected are settled states; further attempts to settle the same promise do not change its result.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q190

**What does it mean for a promise to be resolved but still pending?**

Level: Intermediate

<details><summary>Interview answer</summary>

Resolving to a pending thenable locks the promise to that outcome. It may remain pending until the adopted thenable settles.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q191

**Does calling the Promise constructor defer its executor?**

Level: Intermediate

<details><summary>Interview answer</summary>

No. The executor runs synchronously during construction. Registered then handlers run asynchronously as promise reaction jobs.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q192

**Why does then always return a new promise?**

Level: Intermediate

<details><summary>Interview answer</summary>

Its callback result determines a separate downstream promise, allowing independent continuations. A thrown exception rejects that returned promise.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q193

**What does catch actually handle?**

Level: Intermediate

<details><summary>Interview answer</summary>

Catch is effectively then(undefined, onRejected) for the promise it follows. It handles upstream rejection, not errors thrown by an unrelated branch.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q194

**How does finally influence settlement?**

Level: Intermediate

<details><summary>Interview answer</summary>

A normally completing cleanup preserves the original settlement. Throwing or returning a rejected promise from finally replaces the downstream rejection with the cleanup failure.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q195

**How are thenables assimilated?**

Level: Intermediate

<details><summary>Interview answer</summary>

Promise resolution inspects and calls an object's callable then method under specified scheduling and guarding rules. This lets promises interoperate with other thenable implementations.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q196

**What is Promise.all's ordering contract?**

Level: Intermediate

<details><summary>Interview answer</summary>

On success it returns fulfillment values in input iteration order, regardless of completion order. A rejection produces a rejection of the aggregate without canceling remaining operations.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q197

**When is Promise.allSettled the better choice?**

Level: Intermediate

<details><summary>Interview answer</summary>

When every outcome must be reported even if some operations fail. It returns per-input status records with value or reason after all settle.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q198

**What does Promise.race resolve on?**

Level: Intermediate

<details><summary>Interview answer</summary>

The first settled input determines fulfillment or rejection; racing an empty iterable remains pending. It does not cancel the losing operations.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q199

**How does Promise.any treat rejection?**

Level: Intermediate

<details><summary>Interview answer</summary>

It fulfills on the first fulfillment. When every input rejects, including an empty iterable, it rejects with an AggregateError.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q200

**What is Promise.withResolvers useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

It exposes a promise together with its resolve and reject functions without manually capturing them in an executor. Keep ownership clear to avoid unresolved work.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q201

**What does Promise.try simplify?**

Level: Intermediate

<details><summary>Interview answer</summary>

In supporting engines it invokes a callback and captures synchronous throws or asynchronous results as a promise. It differs from scheduling the callback inside a later then job.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q202

**What does an async function always return?**

Level: Beginner

<details><summary>Interview answer</summary>

A promise that fulfills with the returned value or rejects with an uncaught exception. Returning an existing promise adopts its settlement rather than returning the same identity.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q203

**What happens at an await expression?**

Level: Intermediate

<details><summary>Interview answer</summary>

It performs promise resolution for the operand and suspends the current async evaluation until a continuation job can resume. It does not block the entire JS thread.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q204

**How should errors be handled across await calls?**

Level: Intermediate

<details><summary>Interview answer</summary>

Wrap the await in try/catch if handling locally, and rethrow when callers should know about failure. Returning a promise without await inside try may skip local rejection handling.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q205

**Why can sequential await calls waste time?**

Level: Advanced

<details><summary>Interview answer</summary>

Independent I/O waits can overlap if started before awaiting a combined result. Preserve sequential ordering when later operations require earlier results or concurrency is unsafe.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q206

**Why can Promise.all launch too many requests?**

Level: Intermediate

<details><summary>Interview answer</summary>

Creating all the promises starts work without controlling in-flight count. A bounded worker pool can reduce resource exhaustion and honor service constraints.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q207

**What is cooperative cancellation?**

Level: Advanced

<details><summary>Interview answer</summary>

An API observes an AbortSignal or equivalent cancellation state, then stops or declines further work. JavaScript promises do not cancel their underlying operations automatically.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q208

**What does AbortController.abort communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

It marks the associated signal aborted and notifies listeners. APIs that honor the signal can reject or stop; unrelated operations continue.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q209

**How can you prevent a stale fetch response from replacing newer state?**

Level: Advanced

<details><summary>Interview answer</summary>

Abort obsolete requests where supported and also associate each request with a current generation token. Only the latest valid request may commit results.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q210

**Why should asynchronous retry have limits and backoff?**

Level: Intermediate

<details><summary>Interview answer</summary>

Immediate unlimited retries amplify failures. Retry transient errors selectively with capped exponential backoff, jitter and cancellation; avoid repeating non-idempotent operations unsafely.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q211

**What is a promise rejection that isn't handled?**

Level: Intermediate

<details><summary>Interview answer</summary>

A rejection without an attached relevant handler can trigger host-specific diagnostics or events. Attach handling at the correct boundary rather than swallowing all errors globally.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q212

**What is a deferred-value wrapper's principal risk?**

Level: Advanced

<details><summary>Interview answer</summary>

External resolve/reject ownership can become ambiguous, leaving pending promises forever or hiding errors. Prefer structured lifecycle ownership and guaranteed settlement or cancellation.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q213

**How does an asynchronous generator differ from an async function?**

Level: Advanced

<details><summary>Interview answer</summary>

It produces an async iterator whose next calls return promises of iteration result objects. Values can arrive incrementally without accumulating an entire collection.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)
