# Performance Memory

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q355 · What is garbage collection intended to reclaim?](#q355)
- [Q356 · Why is a detached DOM node sometimes still retained?](#q356)
- [Q357 · What is an unbounded cache problem?](#q357)
- [Q358 · What distinguishes debounce from throttle?](#q358)
- [Q359 · How do you decide whether memoization is beneficial?](#q359)
- [Q360 · Why can a large synchronous JSON parse hurt responsiveness?](#q360)
- [Q361 · What is critical rendering path optimization targeting?](#q361)
- [Q362 · How does asynchronous script loading differ from defer?](#q362)
- [Q363 · Why might splitting into too many chunks hurt performance?](#q363)
- [Q364 · What does an LRU cache evict?](#q364)
- [Q365 · Why is performance.now preferable for elapsed measurements?](#q365)
- [Q366 · What does PerformanceObserver provide?](#q366)
- [Q367 · What is layout thrashing and how can it be avoided?](#q367)
- [Q368 · Why don't JavaScript engines promise a universal optimal data structure?](#q368)
- [Q369 · Why shouldn't WeakRef be used for essential application state?](#q369)
- [Q370 · What are FinalizationRegistry limitations?](#q370)
- [Q371 · How can list virtualization improve UX?](#q371)
- [Q372 · What is the benefit of capping concurrent image or data requests?](#q372)

## Q355

**What is garbage collection intended to reclaim?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Runtime memory that's no longer reachable in a way that requires retention. The exact time of collection is not guaranteed.

**Hinglish:** GC unreachable memory reclaim karta hai. Object still reachable ho toh automatically free nahi, chahe business logic usko unnecessary maan le.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q356

**Why is a detached DOM node sometimes still retained?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A live JavaScript reference, listener, timer or cache may retain it even after removing it from the document. Inspect retaining paths and clear obsolete references.

**Hinglish:** DOM se remove node JS closure, collection ya listener ke reference mein reachable ho sakta hai. Retaining references cleanup karke memory release allow karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q357

**What is an unbounded cache problem?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Stored keys/results accumulate without a predictable limit and can cause increasing memory use. Use maximum capacity, expiry, weak identity metadata or explicit eviction as appropriate.

**Hinglish:** Cache without size/expiry continuously entries retain kar sakta hai. Eviction policy, memory bounds aur stale invalidation maintain karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q358

**What distinguishes debounce from throttle?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Debounce postpones action until input quiets down; throttle limits execution frequency while events continue. Specify leading/trailing semantics for the user interaction.

**Hinglish:** Debounce inactivity ke baad latest call run karta hai; throttle calls frequency restrict karta hai. Input search vs scroll handling alag choice hai.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q359

**How do you decide whether memoization is beneficial?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Measure repeated expensive equivalent work and cache hit rate against memory and key-computation costs. Cheap operations or mostly unique inputs may regress.

**Hinglish:** Memoization useful jab repeated expensive pure computation savings cache memory aur key lookup cost se zyada ho. Measure rather than assume.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q360

**Why can a large synchronous JSON parse hurt responsiveness?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Parsing and subsequent processing run on the executing thread. Large payloads may block input; reduce payload sizes, stream appropriate formats, or use workers.

**Hinglish:** Large JSON.parse synchronous CPU work main thread occupy karta hai; parsing during interaction frame drops cause kar sakti hai. Chunked/server/worker options consider karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q361

**What is critical rendering path optimization targeting?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The resources and work required to produce initial visible content. Reduce unnecessary blocking assets, prioritize important data and measure user-visible improvements.

**Hinglish:** Critical rendering path optimization initial visible render tak required markup, styles, scripts aur resources minimize/prioritize karta hai.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q362

**How does asynchronous script loading differ from defer?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Classic async scripts execute when ready regardless of document order; deferred classic scripts execute after parsing in document order. Module behavior follows its own loading and evaluation rules.

**Hinglish:** Async external classic scripts download complete hone par execute kar sakti hain, order guaranteed nahi. Defer parsing ke baad ordered execution karta hai.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q363

**Why might splitting into too many chunks hurt performance?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Extra request overhead and dependent load waterfalls can offset transferred-byte savings. Balance chunk size with cache reuse, concurrency and actual navigation paths.

**Hinglish:** Too many chunks requests, dependency waterfalls, scheduling aur metadata overhead create karte hain. Split boundaries actual usage aur performance measurements se tune karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q364

**What does an LRU cache evict?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The least recently used entry when capacity is exceeded. A Map combined with recency ordering can implement a bounded cache efficiently.

**Hinglish:** LRU cache capacity meet karne ke liye least recently accessed entry remove karta hai; access/insert par recency update hoti hai.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q365

**Why is performance.now preferable for elapsed measurements?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It provides a monotonic time source relative to an origin, avoiding many wall-clock adjustment problems of Date.now. It may be precision-reduced for privacy.

**Hinglish:** performance.now monotonic timing measure deta hai, wall-clock adjustment se elapsed measurement suffer nahi karta. Date.now calendar timestamp ke liye hai.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q366

**What does PerformanceObserver provide?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Asynchronous access to selected performance entry types such as resource timing or long tasks where supported. Limit retained entries and distinguish measurements from conclusions.

**Hinglish:** PerformanceObserver supported performance entries asynchronous observe karta hai. Metrics vary across browsers, entryType support check karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q367

**What is layout thrashing and how can it be avoided?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Repeated alternating layout reads and DOM/style writes can trigger many synchronous layout calculations. Read values in a batch, write in another and measure changes.

**Hinglish:** Repeated layout read/write alternating forced layout cause kar sakta hai. Needed measurements pehle collect karo, updates batch karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q368

**Why don't JavaScript engines promise a universal optimal data structure?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Engine internals and workloads differ. A benchmark must use representative data, avoid dead-code artifacts and account for warmup, memory and browser constraints.

**Hinglish:** Engine implementation details, data sizes, access patterns aur optimization change hote hain. Algorithmic complexity aur actual representative benchmarks use karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q369

**Why shouldn't WeakRef be used for essential application state?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Garbage collection availability and timing are nondeterministic. A weak dereference can fail; use it only when correctness does not depend on retention.

**Hinglish:** WeakRef target GC kab collect karega guarantee nahi. Essential state weak reference se depend karega toh unexpectedly unavailable ho sakta hai.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q370

**What are FinalizationRegistry limitations?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Finalization callbacks may occur later or not at all before shutdown. Use explicit cleanup for critical resources; registry cleanup is best-effort.

**Hinglish:** FinalizationRegistry callbacks timing uncertain hai aur kabhi execute na bhi hon. Durable cleanup, persistence aur critical resource release is par depend nahi hona chahiye.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q371

**How can list virtualization improve UX?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Render only the visible subset and a small overscan range. Preserve stable keys, focus behavior and scroll positioning, and test variable heights.

**Hinglish:** Virtualization visible plus nearby list items render karti hai, thousands offscreen elements avoid. Scroll position, dynamic heights aur accessibility maintain karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q372

**What is the benefit of capping concurrent image or data requests?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It avoids exhausting connections, decoding capacity or memory and can prioritize visible content. Tune based on metrics rather than blindly serializing every resource.

**Hinglish:** Concurrency cap CPU/memory/network spikes reduce karta hai aur server pressure control karta hai. User-critical requests prioritize aur cancellation implement karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)
