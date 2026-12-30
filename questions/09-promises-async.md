# Promises Async

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

### Quick comparison cheat sheet

| Combinator | Resolves When | Rejects When | Return Shape |
|---|---|---|---|
| `Promise.all` | All fulfill | First rejection | Array of values |
| `Promise.allSettled` | All settle | Never | Array of `{status, value/reason}` |
| `Promise.race` | First settles | First settles (if rejected) | First outcome |
| `Promise.any` | First fulfills | All reject (`AggregateError`) | First fulfilled value |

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

**Why it matters / practical detail:** A pending request is not yet settled; fulfillment and rejection are terminal states for a particular promise. Repeating resolve or reject attempts cannot change its already chosen outcome.

**Hinglish:** Promise pending, fulfilled ya rejected state mein hota hai. Fulfilled/rejected collectively settled hain aur settlement once happens.

**Example se samjho:** Pending promise abhi settled nahi; fulfilled/rejected terminal states hain. Ek baar outcome choose ho gaya toh subsequent resolve/reject usko change nahi karte.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q190

**What does it mean for a promise to be resolved but still pending?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Resolving to a pending thenable locks the promise to that outcome. It may remain pending until the adopted thenable settles.

**Why it matters / practical detail:** Resolving a promise with another pending promise locks it to that promise's eventual outcome. It is resolved in the sense of fate but remains pending until the adopted promise settles.

**Hinglish:** Promise kisi pending thenable ke result se locked ho sakta hai. Resolve ho gaya, lekin underlying value settle hone tak state pending rahega.

**Example se samjho:** Dusri pending promise se resolve karne par outer promise ki fate uske saath lock hoti hai. Inner settle hone tak state pending reh sakti hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q191

**Does calling the Promise constructor defer its executor?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** No. The executor runs synchronously during construction. Registered then handlers run asynchronously as promise reaction jobs.

**Why it matters / practical detail:** Initiating network or file work within an executor starts when the promise is created, not when then is attached. Wrap creation in a function when work must be deferred.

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

**Example se samjho:** Promise constructor ka executor immediately run hota hai. Work baad mein start karna hai toh promise creation ko function mein wrap karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q192

**Why does then always return a new promise?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Its callback result determines a separate downstream promise, allowing independent continuations. A thrown exception rejects that returned promise.

**Why it matters / practical detail:** Each then result can settle differently because its handler may return a value, throw or return another promise. Keeping the returned promise is essential to preserve the intended chain.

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

**Example se samjho:** then se nayi promise milti hai jiska result handler return/throw par depend karta hai. Chain continue karne ke liye returned promise ko preserve karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q193

**What does catch actually handle?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Catch is effectively then(undefined, onRejected) for the promise it follows. It handles upstream rejection, not errors thrown by an unrelated branch.

**Why it matters / practical detail:** Catch handles rejection arriving through its chain; errors in a later detached callback or another unreturned promise are outside that chain. Return or await asynchronous work deliberately.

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

**Example se samjho:** catch sirf connected chain rejection handle karta hai. Detached callback ya unreturned promise ka error automatically catch nahi hoga, return/await sahi jagah karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q194

**How does finally influence settlement?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A normally completing cleanup preserves the original settlement. Throwing or returning a rejected promise from finally replaces the downstream rejection with the cleanup failure.

**Why it matters / practical detail:** Finally performs cleanup without normally transforming the previous settled value or reason. Throwing or returning a rejected promise from cleanup can override that prior outcome.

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

**Example se samjho:** finally cleanup ke liye useful hai aur normal return original result preserve karta hai. Cleanup khud reject/throw kare toh previous outcome override ho sakta hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q195

**How are thenables assimilated?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Promise resolution inspects and calls an object's callable then method under specified scheduling and guarding rules. This lets promises interoperate with other thenable implementations.

**Why it matters / practical detail:** Adopting a thenable can involve reading a user-defined then property and later invoking it through resolution machinery. Treat foreign thenables as executable behavior, not inert data.

**Hinglish:** Promise resolution thenable ka then method obtain/call karke uski eventual settlement adopt karti hai, multiple settlement attempts ignore hote hain.

**Example se samjho:** Thenable resolve karte waqt custom then getter/method chal sakta hai. Foreign thenable ko inert object samajhkar blindly trust mat karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q196

**What is Promise.all's ordering contract?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** On success it returns fulfillment values in input iteration order, regardless of completion order. A rejection produces a rejection of the aggregate without canceling remaining operations.

**Why it matters / practical detail:** Promise.all preserves input order even when a later input finishes first, which simplifies associating results with requests. A rejection still rejects the aggregate without cancelling the remaining work.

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

**Example se samjho:** Promise.all ka result input ordering follow karta hai, completion ordering nahi. Ek reject hone par aggregate reject hota hai, baaki requests automatically cancel nahi.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q197

**When is Promise.allSettled the better choice?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When every outcome must be reported even if some operations fail. It returns per-input status records with value or reason after all settle.

**Why it matters / practical detail:** AllSettled is suitable for a batch dashboard where success and failure of each independent request matter. Inspect every result's status instead of assuming all values fulfilled.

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

**Example se samjho:** Batch dashboard mein kuch request fail aur kuch succeed ho sakti hain. allSettled ke status/value/reason ko individually inspect karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q198

**What does Promise.race resolve on?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The first settled input determines fulfillment or rejection; racing an empty iterable remains pending. It does not cancel the losing operations.

**Why it matters / practical detail:** Race settles on the first settled input, whether fulfillment or rejection. Racing a request against a timer does not stop the losing request; cancellation needs its own mechanism.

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

**Example se samjho:** race first settlement pick karta hai, success ya failure dono. Timeout promise se race karne par actual losing request automatically stop nahi hoti.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q199

**How does Promise.any treat rejection?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It fulfills on the first fulfillment. When every input rejects, including an empty iterable, it rejects with an AggregateError.

**Why it matters / practical detail:** Any is useful when any one successful source is enough despite some failures. If every input rejects, it rejects with an AggregateError containing the reasons.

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

**Example se samjho:** Multiple mirror sources mein ek success enough ho toh Promise.any useful. Sab reject hon toh AggregateError se reasons examine kar sakte ho.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q200

**What is Promise.withResolvers useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It exposes a promise together with its resolve and reject functions without manually capturing them in an executor. Keep ownership clear to avoid unresolved work.

**Why it matters / practical detail:** WithResolvers exposes a promise together with its resolving functions, convenient for bridging an event-driven API. Keep ownership clear so unresolved or double-triggered completion does not leak resources.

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

**Example se samjho:** Event handler ko resolve/reject se connect karna WithResolvers se easy ho sakta hai. Completion ownership clear rakho, pending promise indefinitely na chhodein.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q201

**What does Promise.try simplify?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** In supporting engines it invokes a callback and captures synchronous throws or asynchronous results as a promise. It differs from scheduling the callback inside a later then job.

**Why it matters / practical detail:** Promise.try provides a uniform promise boundary for a function that might throw synchronously or return asynchronous work. It still calls the function immediately rather than scheduling deferred work.

**Hinglish:** Promise.try callback ki sync return, throw aur promise output ko uniform promise result mein wrap karta hai. Legacy runtime support check karo.

**Example se samjho:** Sync throw aur async return dono ko uniform promise result banana Promise.try se easy hai. Function immediate run hota hai, deferred scheduling nahi.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q202

**What does an async function always return?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** A promise that fulfills with the returned value or rejects with an uncaught exception. Returning an existing promise adopts its settlement rather than returning the same identity.

**Why it matters / practical detail:** Returning a plain value from an async function fulfills its promise; throwing rejects it. A caller must await or consume the promise even when the body contains no await.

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

**Example se samjho:** Async function body mein await na ho tab bhi promise return hoti hai. Plain value fulfill aur throw reject banega; caller ko handle karna padega.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q203

**What happens at an await expression?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It performs promise resolution for the operand and suspends the current async evaluation until a continuation job can resume. It does not block the entire JS thread.

**Why it matters / practical detail:** Await suspends only the current async function's continuation rather than blocking the whole thread. Other tasks can run before the awaited continuation resumes.

**Hinglish:** await operand ko promise resolution se process karta hai aur current async function suspend hota hai. Whole JS thread block nahi hota.

**Example se samjho:** await current async function continuation suspend karta hai, poori thread block nahi. Baaki work continue kar sakta hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q204

**How should errors be handled across await calls?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Wrap the await in try/catch if handling locally, and rethrow when callers should know about failure. Returning a promise without await inside try may skip local rejection handling.

**Why it matters / practical detail:** A try/catch surrounding an awaited rejection can handle it locally. Decide whether to recover, wrap with meaningful context or rethrow; swallowing failures can make later state misleading.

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

**Example se samjho:** try/catch awaited error handle karta hai. Recover, contextual error ya rethrow ka decision lo; error chupane se later state misleading ho sakti hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q205

**Why can sequential await calls waste time?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Independent I/O waits can overlap if started before awaiting a combined result. Preserve sequential ordering when later operations require earlier results or concurrency is unsafe.

**Why it matters / practical detail:** If API requests are independent, awaiting one before even starting the second increases total latency. Start them together and await the combined results, while preserving dependencies when one needs the other.

**Hinglish:** Independent tasks ko ek-ek await karna total latency add kar sakta hai. Concurrent start karke await Promise.all useful hai unless dependency hai.

**Example se samjho:** Independent API calls sequential await karne se latency badhti hai. Dono start karke combined await karo, dependent requests mein order preserve rakho.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q206

**Why can Promise.all launch too many requests?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Creating all the promises starts work without controlling in-flight count. A bounded worker pool can reduce resource exhaustion and honor service constraints.

**Why it matters / practical detail:** Launching a large batch at once can overload browser connections or a remote service. Use bounded concurrency and a queue rather than assuming Promise.all provides throttling.

**Hinglish:** Promise.all already-created promises ko observe karta hai; map se hazaar requests start karna server overload kar sakta hai. Bounded concurrency use karo.

**Example se samjho:** Bada batch Promise.all se ek saath launch ho sakta hai, service overload ho sakti hai. Concurrency limiting queue separately implement karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q207

**What is cooperative cancellation?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** An API observes an AbortSignal or equivalent cancellation state, then stops or declines further work. JavaScript promises do not cancel their underlying operations automatically.

**Why it matters / practical detail:** Cooperative cancellation depends on the operation periodically checking an abort signal or other shared state. Cancelling a promise reference alone does not interrupt arbitrary running computation.

**Hinglish:** Cooperative cancellation mein operation regularly cancel signal inspect karke cleanly stop karta hai; signal arbitrary running code forcibly interrupt nahi karta.

**Example se samjho:** Operation ko abort signal observe karke stop karna padta hai. Sirf promise variable discard karne se actual operation stop nahi hota.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q208

**What does AbortController.abort communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It marks the associated signal aborted and notifies listeners. APIs that honor the signal can reject or stop; unrelated operations continue.

**Why it matters / practical detail:** Abort is a notification, often carrying a reason, to consumers using that signal. Only APIs or code honoring it stop; cleanup should handle both completed and aborted operations safely.

**Hinglish:** AbortController.abort signal aborted state aur reason communicate karta hai. Fetch jaise APIs signal respect karte hain, custom task ko implement karna padega.

**Example se samjho:** Abort signal notification deta hai, consumer API ko honor karna hota hai. Already completed operation aur aborted operation dono cleanup paths safe rakho.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q209

**How can you prevent a stale fetch response from replacing newer state?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Abort obsolete requests where supported and also associate each request with a current generation token. Only the latest valid request may commit results.

**Why it matters / practical detail:** When a user changes a search query quickly, an earlier slow response can overwrite the newer result. Use cancellation and/or a monotonically increasing request identifier before applying results.

**Hinglish:** Request ID/version store karo ya previous request abort karo; response apply se pehle current version verify karne par old response newer state overwrite nahi karega.

**Example se samjho:** Search query fast change ho toh old slow response latest result overwrite kar sakta hai. Abort ya request id compare karke sirf current response apply karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q210

**Why should asynchronous retry have limits and backoff?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Immediate unlimited retries amplify failures. Retry transient errors selectively with capped exponential backoff, jitter and cancellation; avoid repeating non-idempotent operations unsafely.

**Why it matters / practical detail:** Repeated immediate retries can amplify an outage and exceed rate limits. Exponential backoff with jitter, bounded attempts and explicit retryable errors reduces load without retrying invalid requests forever.

**Hinglish:** Retry infinite loop downstream overload kar sakta hai. Maximum attempts, delay/backoff aur retryable error classification rakho; non-idempotent actions carefully handle karo.

**Example se samjho:** Immediate retries outage ko aur badha sakti hain. Backoff+jitter, limited attempts aur retryable error classification se unnecessary load kam karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q211

**What is a promise rejection that isn't handled?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A rejection without an attached relevant handler can trigger host-specific diagnostics or events. Attach handling at the correct boundary rather than swallowing all errors globally.

**Why it matters / practical detail:** A rejected promise without a handler can trigger host-specific reporting and, depending on runtime policy, process termination. Attach a handler or intentionally propagate it to an awaited owner.

**Hinglish:** Rejection handler timely attach na ho toh runtime unhandled rejection report kar sakta hai. Host policies differ; promise chains properly return/await karo.

**Example se samjho:** Rejected promise bina handler ke host warning ya process policy trigger kar sakti hai. Rejection ko handle karo ya awaiting caller tak deliberately propagate karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q212

**What is a deferred-value wrapper's principal risk?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** External resolve/reject ownership can become ambiguous, leaving pending promises forever or hiding errors. Prefer structured lifecycle ownership and guaranteed settlement or cancellation.

**Why it matters / practical detail:** A deferred wrapper can remain unresolved if an event never arrives, retaining awaiting continuations. Provide timeout, cancellation or lifecycle-based cleanup when completion is uncertain.

**Hinglish:** Deferred wrapper resolve/reject external code mein expose karta hai, jisse double-settle attempts ignored aur forgot settlement se hanging work ho sakta hai.

**Example se samjho:** Deferred promise ka event na aaye toh woh pending rehkar continuations retain kar sakti hai. Timeout/cancel/cleanup policy define karo.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)

---

## Q213

**How does an asynchronous generator differ from an async function?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It produces an async iterator whose next calls return promises of iteration result objects. Values can arrive incrementally without accumulating an entire collection.

**Why it matters / practical detail:** Async generators provide values incrementally through an async iterator, which allows consumers to stop or process streams without buffering all results. Async functions normally return a single promise.

**Hinglish:** Async generator multiple asynchronously produced values yield karta hai aur async iterator return karta hai. Async function single promise result return karti hai.

**Example se samjho:** Async generator incremental async values deta hai, stream processing mein useful. Async function aam taur par single promise result return karta hai.

</details>

[Back to chapter](#promises-async) · [All topics](../README.md#interview-theory)
