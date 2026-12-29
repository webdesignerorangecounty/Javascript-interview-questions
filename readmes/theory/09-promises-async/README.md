# Promises Async

[All questions](../../../README.md#question-index) · [Original detailed chapter](../../../questions/09-promises-async.md)

## Questions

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

## Answers

### Q189

**What three states does a promise have?**

Level: Beginner

**English:** Pending, fulfilled or rejected. Fulfilled and rejected are settled states; further attempts to settle the same promise do not change its result.

**Concept diagram**

```text
pending --fulfill(value)--> fulfilled(value)
        \--reject(reason)--> rejected(reason)
fulfilled/rejected are settled; subsequent attempts cannot change outcome.
```

**Hinglish:** Promise pending, fulfilled ya rejected state mein hota hai. Fulfilled/rejected collectively settled hain aur settlement once happens.

### Q190

**What does it mean for a promise to be resolved but still pending?**

Level: Intermediate

**English:** Resolving to a pending thenable locks the promise to that outcome. It may remain pending until the adopted thenable settles.

**Hinglish:** Promise kisi pending thenable ke result se locked ho sakta hai. Resolve ho gaya, lekin underlying value settle hone tak state pending rahega.

### Q191

**Does calling the Promise constructor defer its executor?**

Level: Intermediate

**English:** No. The executor runs synchronously during construction. Registered then handlers run asynchronously as promise reaction jobs.

**Illustration:** Promise executor scheduling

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

**Expected JSON:** ["executor","sync",7]

**Hinglish:** Promise constructor executor synchronously run karta hai. then reactions later microtask mein run hoti hain; creation automatically work defer nahi karti.

### Q192

**Why does then always return a new promise?**

Level: Intermediate

**English:** Its callback result determines a separate downstream promise, allowing independent continuations. A thrown exception rejects that returned promise.

**Illustration:** Promise continuation return

```js
return await Promise.resolve(3)
  .then((n) => n + 4)
  .then((n) => n * 2);
```

**Expected JSON:** 14

**Hinglish:** then ka resulting promise callback result adopt karta hai, thrown exception ko rejection banata hai. Isliye chaining mein har step naya promise hai.

### Q193

**What does catch actually handle?**

Level: Intermediate

**English:** Catch is effectively then(undefined, onRejected) for the promise it follows. It handles upstream rejection, not errors thrown by an unrelated branch.

**Illustration:** Recovering from rejected promise

```js
return await Promise.reject('missing')
  .catch((x) => x.length)
  .then((n) => n + 1);
```

**Expected JSON:** 8

**Hinglish:** catch rejection handler hai; preceding chain ki rejection ya thrown error handle karta hai. Handler return value se chain recover bhi ho sakti hai.

### Q194

**How does finally influence settlement?**

Level: Intermediate

**English:** A normally completing cleanup preserves the original settlement. Throwing or returning a rejected promise from finally replaces the downstream rejection with the cleanup failure.

**Illustration:** Finally preserving result

```js
return await Promise.resolve(4).finally(() => 99);
```

**Expected JSON:** 4

**Hinglish:** finally cleanup run karta hai regardless settlement. Normal completion original state pass through, throw/reject original outcome replace kar sakta hai.

### Q195

**How are thenables assimilated?**

Level: Intermediate

**English:** Promise resolution inspects and calls an object's callable then method under specified scheduling and guarding rules. This lets promises interoperate with other thenable implementations.

**Hinglish:** Promise resolution thenable ka then method obtain/call karke uski eventual settlement adopt karti hai, multiple settlement attempts ignore hote hain.

### Q196

**What is Promise.all's ordering contract?**

Level: Intermediate

**English:** On success it returns fulfillment values in input iteration order, regardless of completion order. A rejection produces a rejection of the aggregate without canceling remaining operations.

**Illustration:** All result input order

```js
const a = new Promise((r) => setTimeout(() => r('slow'), 10));
return await Promise.all([a, Promise.resolve('fast'), 7]);
```

**Expected JSON:** ["slow","fast",7]

**Hinglish:** Promise.all input order mein values return karta hai, finishing order mein nahi. Kisi input ki rejection overall result reject karti hai.

### Q197

**When is Promise.allSettled the better choice?**

Level: Intermediate

**English:** When every outcome must be reported even if some operations fail. It returns per-input status records with value or reason after all settle.

**Illustration:** AllSettled records

```js
return await Promise.allSettled([Promise.resolve(2), Promise.reject('bad')]);
```

**Expected JSON:** [{"status":"fulfilled","value":2},{"status":"rejected","reason":"bad"}]

**Hinglish:** allSettled use karo jab har task ka success/failure status chahiye, even kuch fail ho jaaye. Result records input order mein aate hain.

### Q198

**What does Promise.race resolve on?**

Level: Intermediate

**English:** The first settled input determines fulfillment or rejection; racing an empty iterable remains pending. It does not cancel the losing operations.

**Illustration:** Race's empty pending status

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

**Expected JSON:** false

**Hinglish:** race first settle hone wale input ka value ya rejection leta hai. Empty iterable pending forever; remaining tasks cancel nahi hote.

### Q199

**How does Promise.any treat rejection?**

Level: Intermediate

**English:** It fulfills on the first fulfillment. When every input rejects, including an empty iterable, it rejects with an AggregateError.

**Illustration:** Any tolerates early rejection

```js
return await Promise.any([Promise.reject('no'), Promise.resolve('yes')]);
```

**Expected JSON:** "yes"

**Hinglish:** any first fulfilled promise leta hai. Sirf sab reject hone par AggregateError milta hai jisme errors input order mein hain.

### Q200

**What is Promise.withResolvers useful for?**

Level: Intermediate

**English:** It exposes a promise together with its resolve and reject functions without manually capturing them in an executor. Keep ownership clear to avoid unresolved work.

**Illustration:** External resolver once only

```js
const { promise, resolve, reject } = Promise.withResolvers();
resolve(4);
reject('later');
resolve(5);
return await promise;
```

**Expected JSON:** 4

**Hinglish:** withResolvers ek object mein promise, resolve aur reject provide karta hai. External event ko future promise settlement se link karna simpler hota hai.

### Q201

**What does Promise.try simplify?**

Level: Intermediate

**English:** In supporting engines it invokes a callback and captures synchronous throws or asynchronous results as a promise. It differs from scheduling the callback inside a later then job.

**Hinglish:** Promise.try callback ki sync return, throw aur promise output ko uniform promise result mein wrap karta hai. Legacy runtime support check karo.

### Q202

**What does an async function always return?**

Level: Beginner

**English:** A promise that fulfills with the returned value or rejects with an uncaught exception. Returning an existing promise adopts its settlement rather than returning the same identity.

**Illustration:** Async returning promise identity

```js
const p = Promise.resolve(3);
async function f() {
  return p;
}
const q = f();
return [q === p, await q];
```

**Expected JSON:** [false,3]

**Hinglish:** Async function always promise return karti hai, even normal return value ho. Thrown error rejected promise ban jata hai.

### Q203

**What happens at an await expression?**

Level: Intermediate

**English:** It performs promise resolution for the operand and suspends the current async evaluation until a continuation job can resume. It does not block the entire JS thread.

**Hinglish:** await operand ko promise resolution se process karta hai aur current async function suspend hota hai. Whole JS thread block nahi hota.

### Q204

**How should errors be handled across await calls?**

Level: Intermediate

**English:** Wrap the await in try/catch if handling locally, and rethrow when callers should know about failure. Returning a promise without await inside try may skip local rejection handling.

**Illustration:** Await in try catches rejection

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

**Expected JSON:** "caught fail"

**Hinglish:** Related awaited operations ko try/catch mein wrap karo aur expected failure handle karo. Catch mein meaningful recovery ya rethrow choose karo.

### Q205

**Why can sequential await calls waste time?**

Level: Advanced

**English:** Independent I/O waits can overlap if started before awaiting a combined result. Preserve sequential ordering when later operations require earlier results or concurrency is unsafe.

**Hinglish:** Independent tasks ko ek-ek await karna total latency add kar sakta hai. Concurrent start karke await Promise.all useful hai unless dependency hai.

### Q206

**Why can Promise.all launch too many requests?**

Level: Intermediate

**English:** Creating all the promises starts work without controlling in-flight count. A bounded worker pool can reduce resource exhaustion and honor service constraints.

**Hinglish:** Promise.all already-created promises ko observe karta hai; map se hazaar requests start karna server overload kar sakta hai. Bounded concurrency use karo.

### Q207

**What is cooperative cancellation?**

Level: Advanced

**English:** An API observes an AbortSignal or equivalent cancellation state, then stops or declines further work. JavaScript promises do not cancel their underlying operations automatically.

**Hinglish:** Cooperative cancellation mein operation regularly cancel signal inspect karke cleanly stop karta hai; signal arbitrary running code forcibly interrupt nahi karta.

### Q208

**What does AbortController.abort communicate?**

Level: Intermediate

**English:** It marks the associated signal aborted and notifies listeners. APIs that honor the signal can reject or stop; unrelated operations continue.

**Hinglish:** AbortController.abort signal aborted state aur reason communicate karta hai. Fetch jaise APIs signal respect karte hain, custom task ko implement karna padega.

### Q209

**How can you prevent a stale fetch response from replacing newer state?**

Level: Advanced

**English:** Abort obsolete requests where supported and also associate each request with a current generation token. Only the latest valid request may commit results.

**Hinglish:** Request ID/version store karo ya previous request abort karo; response apply se pehle current version verify karne par old response newer state overwrite nahi karega.

### Q210

**Why should asynchronous retry have limits and backoff?**

Level: Intermediate

**English:** Immediate unlimited retries amplify failures. Retry transient errors selectively with capped exponential backoff, jitter and cancellation; avoid repeating non-idempotent operations unsafely.

**Hinglish:** Retry infinite loop downstream overload kar sakta hai. Maximum attempts, delay/backoff aur retryable error classification rakho; non-idempotent actions carefully handle karo.

### Q211

**What is a promise rejection that isn't handled?**

Level: Intermediate

**English:** A rejection without an attached relevant handler can trigger host-specific diagnostics or events. Attach handling at the correct boundary rather than swallowing all errors globally.

**Hinglish:** Rejection handler timely attach na ho toh runtime unhandled rejection report kar sakta hai. Host policies differ; promise chains properly return/await karo.

### Q212

**What is a deferred-value wrapper's principal risk?**

Level: Advanced

**English:** External resolve/reject ownership can become ambiguous, leaving pending promises forever or hiding errors. Prefer structured lifecycle ownership and guaranteed settlement or cancellation.

**Hinglish:** Deferred wrapper resolve/reject external code mein expose karta hai, jisse double-settle attempts ignored aur forgot settlement se hanging work ho sakta hai.

### Q213

**How does an asynchronous generator differ from an async function?**

Level: Advanced

**English:** It produces an async iterator whose next calls return promises of iteration result objects. Values can arrive incrementally without accumulating an entire collection.

**Hinglish:** Async generator multiple asynchronously produced values yield karta hai aur async iterator return karta hai. Async function single promise result return karti hai.
