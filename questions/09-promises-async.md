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

**English:** Pending, fulfilled or rejected. Fulfilled and rejected are settled states; further attempts to settle the same promise do not change its result.

**Hinglish:** Promise pending, fulfilled ya rejected state mein hota hai. Fulfilled/rejected collectively settled hain aur settlement once happens.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q190

**What does it mean for a promise to be resolved but still pending?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Resolving to a pending thenable locks the promise to that outcome. It may remain pending until the adopted thenable settles.

**Hinglish:** Promise kisi pending thenable ke result se locked ho sakta hai. Resolve ho gaya, lekin underlying value settle hone tak state pending rahega.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q191

**Does calling the Promise constructor defer its executor?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** No. The executor runs synchronously during construction. Registered then handlers run asynchronously as promise reaction jobs.

**Runnable illustration — Promise executor scheduling**

```js
const a = [];
const p = new Promise((r) => {
  a.push('executor');
  r(7);
});
p.then((n) => a.push(n));
a.push('sync');
await p;
return a;
```

**Expected JSON:**

```json
["executor","sync",7]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o083)

**Hinglish:** Promise constructor executor synchronously run karta hai. then reactions later microtask mein run hoti hain; creation automatically work defer nahi karti.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q192

**Why does then always return a new promise?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Its callback result determines a separate downstream promise, allowing independent continuations. A thrown exception rejects that returned promise.

**Runnable illustration — Promise continuation return**

```js
return await Promise.resolve(3)
  .then((n) => n + 4)
  .then((n) => n * 2);
```

**Expected JSON:**

```json
14
```

[Trace and bilingual reasoning](../output-prediction/README.md#o084)

**Hinglish:** then ka resulting promise callback result adopt karta hai, thrown exception ko rejection banata hai. Isliye chaining mein har step naya promise hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q193

**What does catch actually handle?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Catch is effectively then(undefined, onRejected) for the promise it follows. It handles upstream rejection, not errors thrown by an unrelated branch.

**Runnable illustration — Recovering from rejected promise**

```js
return await Promise.reject('missing')
  .catch((x) => x.length)
  .then((n) => n + 1);
```

**Expected JSON:**

```json
8
```

[Trace and bilingual reasoning](../output-prediction/README.md#o085)

**Hinglish:** catch rejection handler hai; preceding chain ki rejection ya thrown error handle karta hai. Handler return value se chain recover bhi ho sakti hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q194

**How does finally influence settlement?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A normally completing cleanup preserves the original settlement. Throwing or returning a rejected promise from finally replaces the downstream rejection with the cleanup failure.

**Runnable illustration — Finally preserving result**

```js
return await Promise.resolve(4).finally(() => 99);
```

**Expected JSON:**

```json
4
```

[Trace and bilingual reasoning](../output-prediction/README.md#o086)

**Hinglish:** finally cleanup run karta hai regardless settlement. Normal completion original state pass through, throw/reject original outcome replace kar sakta hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q195

**How are thenables assimilated?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Promise resolution inspects and calls an object's callable then method under specified scheduling and guarding rules. This lets promises interoperate with other thenable implementations.

**Hinglish:** Promise resolution thenable ka then method obtain/call karke uski eventual settlement adopt karti hai, multiple settlement attempts ignore hote hain.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q196

**What is Promise.all's ordering contract?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** On success it returns fulfillment values in input iteration order, regardless of completion order. A rejection produces a rejection of the aggregate without canceling remaining operations.

**Runnable illustration — All result input order**

```js
const a = new Promise((r) => setTimeout(() => r('slow'), 10));
return await Promise.all([a, Promise.resolve('fast'), 7]);
```

**Expected JSON:**

```json
["slow","fast",7]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o088)

**Hinglish:** Promise.all input order mein values return karta hai, finishing order mein nahi. Kisi input ki rejection overall result reject karti hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q197

**When is Promise.allSettled the better choice?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When every outcome must be reported even if some operations fail. It returns per-input status records with value or reason after all settle.

**Runnable illustration — AllSettled records**

```js
return await Promise.allSettled([Promise.resolve(2), Promise.reject('bad')]);
```

**Expected JSON:**

```json
[{"status":"fulfilled","value":2},{"status":"rejected","reason":"bad"}]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o089)

**Hinglish:** allSettled use karo jab har task ka success/failure status chahiye, even kuch fail ho jaaye. Result records input order mein aate hain.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q198

**What does Promise.race resolve on?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The first settled input determines fulfillment or rejection; racing an empty iterable remains pending. It does not cancel the losing operations.

**Runnable illustration — Race's empty pending status**

```js
const race = Promise.race([]);
let settled = false;
race.then(
  () => (settled = true),
  () => (settled = true)
);
await Promise.resolve();
return settled;
```

**Expected JSON:**

```json
false
```

[Trace and bilingual reasoning](../output-prediction/README.md#o092)

**Hinglish:** race first settle hone wale input ka value ya rejection leta hai. Empty iterable pending forever; remaining tasks cancel nahi hote.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q199

**How does Promise.any treat rejection?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It fulfills on the first fulfillment. When every input rejects, including an empty iterable, it rejects with an AggregateError.

**Runnable illustration — Any tolerates early rejection**

```js
return await Promise.any([Promise.reject('no'), Promise.resolve('yes')]);
```

**Expected JSON:**

```json
"yes"
```

[Trace and bilingual reasoning](../output-prediction/README.md#o090)

**Hinglish:** any first fulfilled promise leta hai. Sirf sab reject hone par AggregateError milta hai jisme errors input order mein hain.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q200

**What is Promise.withResolvers useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It exposes a promise together with its resolve and reject functions without manually capturing them in an executor. Keep ownership clear to avoid unresolved work.

**Runnable illustration — External resolver once only**

```js
const { promise, resolve, reject } = Promise.withResolvers();
resolve(4);
reject('later');
resolve(5);
return await promise;
```

**Expected JSON:**

```json
4
```

[Trace and bilingual reasoning](../output-prediction/README.md#o093)

**Hinglish:** withResolvers ek object mein promise, resolve aur reject provide karta hai. External event ko future promise settlement se link karna simpler hota hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q201

**What does Promise.try simplify?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** In supporting engines it invokes a callback and captures synchronous throws or asynchronous results as a promise. It differs from scheduling the callback inside a later then job.

**Hinglish:** Promise.try callback ki sync return, throw aur promise output ko uniform promise result mein wrap karta hai. Legacy runtime support check karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q202

**What does an async function always return?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** A promise that fulfills with the returned value or rejects with an uncaught exception. Returning an existing promise adopts its settlement rather than returning the same identity.

**Runnable illustration — Async returning promise identity**

```js
const p = Promise.resolve(3);
async function f() {
  return p;
}
const q = f();
return [q === p, await q];
```

**Expected JSON:**

```json
[false,3]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o094)

**Hinglish:** Async function always promise return karti hai, even normal return value ho. Thrown error rejected promise ban jata hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q203

**What happens at an await expression?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It performs promise resolution for the operand and suspends the current async evaluation until a continuation job can resume. It does not block the entire JS thread.

**Hinglish:** await operand ko promise resolution se process karta hai aur current async function suspend hota hai. Whole JS thread block nahi hota.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q204

**How should errors be handled across await calls?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Wrap the await in try/catch if handling locally, and rethrow when callers should know about failure. Returning a promise without await inside try may skip local rejection handling.

**Runnable illustration — Await in try catches rejection**

```js
async function f() {
  try {
    return await Promise.reject('fail');
  } catch (e) {
    return 'caught ' + e;
  }
}
return await f();
```

**Expected JSON:**

```json
"caught fail"
```

[Trace and bilingual reasoning](../output-prediction/README.md#o095)

**Hinglish:** Related awaited operations ko try/catch mein wrap karo aur expected failure handle karo. Catch mein meaningful recovery ya rethrow choose karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q205

**Why can sequential await calls waste time?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Independent I/O waits can overlap if started before awaiting a combined result. Preserve sequential ordering when later operations require earlier results or concurrency is unsafe.

**Hinglish:** Independent tasks ko ek-ek await karna total latency add kar sakta hai. Concurrent start karke await Promise.all useful hai unless dependency hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q206

**Why can Promise.all launch too many requests?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Creating all the promises starts work without controlling in-flight count. A bounded worker pool can reduce resource exhaustion and honor service constraints.

**Hinglish:** Promise.all already-created promises ko observe karta hai; map se hazaar requests start karna server overload kar sakta hai. Bounded concurrency use karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q207

**What is cooperative cancellation?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** An API observes an AbortSignal or equivalent cancellation state, then stops or declines further work. JavaScript promises do not cancel their underlying operations automatically.

**Hinglish:** Cooperative cancellation mein operation regularly cancel signal inspect karke cleanly stop karta hai; signal arbitrary running code forcibly interrupt nahi karta.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q208

**What does AbortController.abort communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It marks the associated signal aborted and notifies listeners. APIs that honor the signal can reject or stop; unrelated operations continue.

**Hinglish:** AbortController.abort signal aborted state aur reason communicate karta hai. Fetch jaise APIs signal respect karte hain, custom task ko implement karna padega.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q209

**How can you prevent a stale fetch response from replacing newer state?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Abort obsolete requests where supported and also associate each request with a current generation token. Only the latest valid request may commit results.

**Hinglish:** Request ID/version store karo ya previous request abort karo; response apply se pehle current version verify karne par old response newer state overwrite nahi karega.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q210

**Why should asynchronous retry have limits and backoff?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Immediate unlimited retries amplify failures. Retry transient errors selectively with capped exponential backoff, jitter and cancellation; avoid repeating non-idempotent operations unsafely.

**Hinglish:** Retry infinite loop downstream overload kar sakta hai. Maximum attempts, delay/backoff aur retryable error classification rakho; non-idempotent actions carefully handle karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q211

**What is a promise rejection that isn't handled?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A rejection without an attached relevant handler can trigger host-specific diagnostics or events. Attach handling at the correct boundary rather than swallowing all errors globally.

**Hinglish:** Rejection handler timely attach na ho toh runtime unhandled rejection report kar sakta hai. Host policies differ; promise chains properly return/await karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q212

**What is a deferred-value wrapper's principal risk?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** External resolve/reject ownership can become ambiguous, leaving pending promises forever or hiding errors. Prefer structured lifecycle ownership and guaranteed settlement or cancellation.

**Hinglish:** Deferred wrapper resolve/reject external code mein expose karta hai, jisse double-settle attempts ignored aur forgot settlement se hanging work ho sakta hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q213

**How does an asynchronous generator differ from an async function?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It produces an async iterator whose next calls return promises of iteration result objects. Values can arrive incrementally without accumulating an entire collection.

**Hinglish:** Async generator multiple asynchronously produced values yield karta hai aur async iterator return karta hai. Async function single promise result return karti hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)
