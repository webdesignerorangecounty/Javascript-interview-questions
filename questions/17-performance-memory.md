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

**Why it matters / practical detail:** Garbage collection reclaims unreachable objects rather than objects that are merely no longer useful to the developer. Keeping an unnecessary reference can retain a large object graph.

**Hinglish:** GC unreachable memory reclaim karta hai. Object still reachable ho toh automatically free nahi, chahe business logic usko unnecessary maan le.

**Example se samjho:** GC unreachable objects reclaim karta hai, sirf logically unused objects nahi. Unnecessary reference retained ho toh poora data graph memory mein reh sakta hai.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q356

**Why is a detached DOM node sometimes still retained?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A live JavaScript reference, listener, timer or cache may retain it even after removing it from the document. Inspect retaining paths and clear obsolete references.

**Why it matters / practical detail:** Removing a node from the document does not make it collectible if listeners, closures or caches still reference it. Inspect retained references when a component repeatedly mounts and unmounts.

**Hinglish:** DOM se remove node JS closure, collection ya listener ke reference mein reachable ho sakta hai. Retaining references cleanup karke memory release allow karo.

**Example se samjho:** DOM se node remove karna enough nahi agar closure/cache reference rakhe. Repeated mount/unmount memory test mein retainers inspect karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q357

**What is an unbounded cache problem?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Stored keys/results accumulate without a predictable limit and can cause increasing memory use. Use maximum capacity, expiry, weak identity metadata or explicit eviction as appropriate.

**Why it matters / practical detail:** A cache that adds a new key for every unique input can grow throughout a long-running application. Define a size bound, expiry or eviction strategy tied to actual reuse.

**Hinglish:** Cache without size/expiry continuously entries retain kar sakta hai. Eviction policy, memory bounds aur stale invalidation maintain karo.

**Example se samjho:** Har unique input ke liye cache entry add karoge toh memory grow ho sakti hai. Size limit, expiry aur eviction reuse pattern se decide karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q358

**What distinguishes debounce from throttle?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Debounce postpones action until input quiets down; throttle limits execution frequency while events continue. Specify leading/trailing semantics for the user interaction.

**Why it matters / practical detail:** Debounce is appropriate when a search should run after typing pauses; throttle is useful when a continuous scroll or resize handler needs bounded update frequency. Choose leading/trailing behavior explicitly.

**Hinglish:** Debounce inactivity ke baad latest call run karta hai; throttle calls frequency restrict karta hai. Input search vs scroll handling alag choice hai.

**Example se samjho:** Typing pause ke baad search debounce se useful; continuous scroll update limit karna throttle ka use. Leading/trailing contract clear rakho.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q359

**How do you decide whether memoization is beneficial?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Measure repeated expensive equivalent work and cache hit rate against memory and key-computation costs. Cheap operations or mostly unique inputs may regress.

**Why it matters / practical detail:** Memoization pays off when repeated expensive work is common and key calculation and storage costs are smaller than recomputation. If most inputs are unique, caching may hurt both memory and speed.

**Hinglish:** Memoization useful jab repeated expensive pure computation savings cache memory aur key lookup cost se zyada ho. Measure rather than assume.

**Example se samjho:** Repeated expensive input ho toh memoization benefit de sakti hai. Mostly unique inputs mein cache overhead aur memory cost benefit se zyada ho sakti hai.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q360

**Why can a large synchronous JSON parse hurt responsiveness?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Parsing and subsequent processing run on the executing thread. Large payloads may block input; reduce payload sizes, stream appropriate formats, or use workers.

**Why it matters / practical detail:** JSON parsing may occupy the main thread for large data, delaying interactions. Reduce payload size, stream supported formats or move heavy processing to a worker when measured latency warrants it.

**Hinglish:** Large JSON.parse synchronous CPU work main thread occupy karta hai; parsing during interaction frame drops cause kar sakti hai. Chunked/server/worker options consider karo.

**Example se samjho:** Large JSON parse main thread block kar sakta hai. Payload reduce, supported streaming ya measured need par worker use karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q361

**What is critical rendering path optimization targeting?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The resources and work required to produce initial visible content. Reduce unnecessary blocking assets, prioritize important data and measure user-visible improvements.

**Why it matters / practical detail:** Critical rendering path work includes identifying the resources necessary for the first meaningful render and reducing unnecessary blocking. Optimize measured user-visible metrics rather than blindly deferring everything.

**Hinglish:** Critical rendering path optimization initial visible render tak required markup, styles, scripts aur resources minimize/prioritize karta hai.

**Example se samjho:** First meaningful render ke required resources optimize karo. Har script/style defer karna blindly better nahi; real user metrics measure karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q362

**How does asynchronous script loading differ from defer?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Classic async scripts execute when ready regardless of document order; deferred classic scripts execute after parsing in document order. Module behavior follows its own loading and evaluation rules.

**Why it matters / practical detail:** Async scripts can execute when downloaded and disrupt assumed order; deferred classic scripts execute after parsing in document order. Choose based on whether scripts depend on one another or parsed DOM.

**Hinglish:** Async external classic scripts download complete hone par execute kar sakti hain, order guaranteed nahi. Defer parsing ke baad ordered execution karta hai.

**Example se samjho:** async download complete hone par execute ho sakta hai, defer parsing ke baad order maintain karta hai. Dependency aur DOM timing ke hisab se select karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q363

**Why might splitting into too many chunks hurt performance?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Extra request overhead and dependent load waterfalls can offset transferred-byte savings. Balance chunk size with cache reuse, concurrency and actual navigation paths.

**Why it matters / practical detail:** Too many small chunks can increase metadata, request and parse overhead even if each chunk is individually tiny. Balance cache reuse and initial payload against measured network behavior.

**Hinglish:** Too many chunks requests, dependency waterfalls, scheduling aur metadata overhead create karte hain. Split boundaries actual usage aur performance measurements se tune karo.

**Example se samjho:** Bahut small chunks se requests/metadata overhead badhta hai. Cache reuse aur initial load ka tradeoff measure karke split karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q364

**What does an LRU cache evict?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The least recently used entry when capacity is exceeded. A Map combined with recency ordering can implement a bounded cache efficiently.

**Why it matters / practical detail:** An LRU cache evicts the entry treated as least recently used when capacity is exceeded. Updating recency on reads as well as relevant writes is part of its advertised behavior.

**Hinglish:** LRU cache capacity meet karne ke liye least recently accessed entry remove karta hai; access/insert par recency update hoti hai.

**Example se samjho:** LRU capacity full hone par least recently accessed entry remove karta hai. Reads/writes par recency update policy correct rakho.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q365

**Why is performance.now preferable for elapsed measurements?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It provides a monotonic time source relative to an origin, avoiding many wall-clock adjustment problems of Date.now. It may be precision-reduced for privacy.

**Why it matters / practical detail:** Performance.now is intended for monotonic elapsed timing rather than wall clock, reducing errors from clock adjustments. Use Date for calendar timestamps and performance timing for durations.

**Hinglish:** performance.now monotonic timing measure deta hai, wall-clock adjustment se elapsed measurement suffer nahi karta. Date.now calendar timestamp ke liye hai.

**Example se samjho:** Elapsed benchmark mein system clock adjust hone ka effect avoid karne ke liye performance.now use karo. Calendar timestamp ke liye Date alag hai.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q366

**What does PerformanceObserver provide?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Asynchronous access to selected performance entry types such as resource timing or long tasks where supported. Limit retained entries and distinguish measurements from conclusions.

**Why it matters / practical detail:** PerformanceObserver receives supported performance entries asynchronously, enabling instrumentation without continuously polling all entries. Observe only useful entry types and disconnect when no longer needed.

**Hinglish:** PerformanceObserver supported performance entries asynchronous observe karta hai. Metrics vary across browsers, entryType support check karo.

**Example se samjho:** PerformanceObserver relevant entries asynchronously track karta hai. Unnecessary entry types observe karke overhead na badhao aur lifecycle par disconnect karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q367

**What is layout thrashing and how can it be avoided?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Repeated alternating layout reads and DOM/style writes can trigger many synchronous layout calculations. Read values in a batch, write in another and measure changes.

**Why it matters / practical detail:** Alternating a layout-affecting style write with a geometry read on every loop iteration can force repeated layout. Separate measurement from mutation and batch DOM changes.

**Hinglish:** Repeated layout read/write alternating forced layout cause kar sakta hai. Needed measurements pehle collect karo, updates batch karo.

**Example se samjho:** Har iteration mein style write phir geometry read se repeated forced layout ho sakta hai. Pehle reads collect karo, baad mein writes batch karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q368

**Why don't JavaScript engines promise a universal optimal data structure?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Engine internals and workloads differ. A benchmark must use representative data, avoid dead-code artifacts and account for warmup, memory and browser constraints.

**Why it matters / practical detail:** Engine representations vary by implementation and can change based on observed data shapes and access patterns. Select a structure by contract and measured workload, not a universal microbenchmark claim.

**Hinglish:** Engine implementation details, data sizes, access patterns aur optimization change hote hain. Algorithmic complexity aur actual representative benchmarks use karo.

**Example se samjho:** Engine optimizations shape/runtime par depend karti hain. Data structure ko contract aur actual workload benchmark se choose karo, universal fastest claim nahi.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q369

**Why shouldn't WeakRef be used for essential application state?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Garbage collection availability and timing are nondeterministic. A weak dereference can fail; use it only when correctness does not depend on retention.

**Why it matters / practical detail:** A weak reference may become empty whenever the referenced object becomes unreachable and collection occurs. Essential business state therefore requires a strong reference and an explicit lifetime policy.

**Hinglish:** WeakRef target GC kab collect karega guarantee nahi. Essential state weak reference se depend karega toh unexpectedly unavailable ho sakta hai.

**Example se samjho:** WeakRef kabhi object miss kar sakta hai jab GC collect kare. Essential state ke liye strong reference aur explicit ownership chahiye.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q370

**What are FinalizationRegistry limitations?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Finalization callbacks may occur later or not at all before shutdown. Use explicit cleanup for critical resources; registry cleanup is best-effort.

**Why it matters / practical detail:** Finalization callbacks have no dependable timing and may never run before shutdown. Use explicit close/dispose for resources requiring prompt release, not finalization as a lifecycle guarantee.

**Hinglish:** FinalizationRegistry callbacks timing uncertain hai aur kabhi execute na bhi hon. Durable cleanup, persistence aur critical resource release is par depend nahi hona chahiye.

**Example se samjho:** FinalizationRegistry cleanup timing guaranteed nahi aur shutdown se pehle callback na bhi aaye. File/resource ko explicit dispose/close karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q371

**How can list virtualization improve UX?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Render only the visible subset and a small overscan range. Preserve stable keys, focus behavior and scroll positioning, and test variable heights.

**Why it matters / practical detail:** Virtualization renders only a window of a large list, reducing DOM nodes and layout work. Preserve keyboard navigation, focus and scroll position when rows are recycled.

**Hinglish:** Virtualization visible plus nearby list items render karti hai, thousands offscreen elements avoid. Scroll position, dynamic heights aur accessibility maintain karo.

**Example se samjho:** Virtualization visible window render karke DOM load kam karti hai. Recycled rows ke saath focus, keyboard navigation aur scroll position preserve karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)

---

## Q372

**What is the benefit of capping concurrent image or data requests?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It avoids exhausting connections, decoding capacity or memory and can prioritize visible content. Tune based on metrics rather than blindly serializing every resource.

**Why it matters / practical detail:** A bounded queue avoids flooding the runtime and network with work that competes for memory, connections and CPU. Treat the limit as a tunable workload parameter.

**Hinglish:** Concurrency cap CPU/memory/network spikes reduce karta hai aur server pressure control karta hai. User-critical requests prioritize aur cancellation implement karo.

**Example se samjho:** Concurrent requests cap se memory/network/CPU pressure control hota hai. Limit actual workload aur service capacity ke hisab se tune karo.

</details>

[Back to chapter](#performance-memory) · [All topics](../README.md#interview-theory)
