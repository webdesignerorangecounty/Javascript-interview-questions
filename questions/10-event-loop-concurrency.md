# Event Loop Concurrency

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q214 · Is the browser's JavaScript engine the entire event loop?](#q214)
- [Q215 · What is run-to-completion execution?](#q215)
- [Q216 · When do promise reactions normally execute in a browser?](#q216)
- [Q217 · What is queueMicrotask for?](#q217)
- [Q218 · How can recursively scheduled microtasks starve the UI?](#q218)
- [Q219 · Does setTimeout guarantee exact execution time?](#q219)
- [Q220 · What is requestAnimationFrame useful for?](#q220)
- [Q221 · What is the use case for a dedicated Web Worker?](#q221)
- [Q222 · What tradeoff applies when transferring large worker buffers?](#q222)
- [Q223 · What does SharedArrayBuffer enable?](#q223)
- [Q224 · What is an atomic read-modify-write operation?](#q224)
- [Q225 · Why can't Atomics.wait block the main browser thread?](#q225)
- [Q226 · What is worker termination versus cooperative stop?](#q226)
- [Q227 · How is the Node.js event loop different from a browser event loop?](#q227)
- [Q228 · Why can process.nextTick cause Node I/O starvation?](#q228)
- [Q229 · Why should nextTick versus Promise ordering examples identify module format?](#q229)
- [Q230 · How can heavy work be split without a worker?](#q230)
- [Q231 · What is the risk of a setInterval whose work takes longer than its period?](#q231)

## Q214

**Is the browser's JavaScript engine the entire event loop?**

Level: Beginner

<details><summary>Interview answer</summary>

No. The host coordinates tasks, microtasks, input, timers and rendering. ECMAScript defines language execution and jobs, but browsers define scheduling rules.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q215

**What is run-to-completion execution?**

Level: Intermediate

<details><summary>Interview answer</summary>

A JavaScript job executes synchronously until it returns or suspends. Other tasks do not interrupt ordinary same-agent synchronous code halfway through.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q216

**When do promise reactions normally execute in a browser?**

Level: Intermediate

<details><summary>Interview answer</summary>

They are microtasks processed at a microtask checkpoint after the current synchronous work, before moving to a later ordinary task.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q217

**What is queueMicrotask for?**

Level: Intermediate

<details><summary>Interview answer</summary>

It schedules a callback at the microtask checkpoint. It is useful for deferring work within an event-loop turn without the semantics of a promise rejection.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q218

**How can recursively scheduled microtasks starve the UI?**

Level: Advanced

<details><summary>Interview answer</summary>

If each microtask adds another continuously, the queue may never drain. Rendering and ordinary tasks then cannot progress; yield bounded chunks to later tasks.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q219

**Does setTimeout guarantee exact execution time?**

Level: Intermediate

<details><summary>Interview answer</summary>

It establishes a delay after which the callback becomes eligible, not an exact deadline. Busy code, throttling and host policies can postpone execution.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q220

**What is requestAnimationFrame useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

It schedules visual updates before an upcoming repaint in a browser context. Use the provided timestamp and avoid assuming fixed 60Hz frames.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q221

**What is the use case for a dedicated Web Worker?**

Level: Intermediate

<details><summary>Interview answer</summary>

Run substantial computational work away from the main UI thread. Workers lack direct DOM access and communicate via structured-clone messages or permitted shared memory.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q222

**What tradeoff applies when transferring large worker buffers?**

Level: Advanced

<details><summary>Interview answer</summary>

Transfer avoids copying ownership of supported buffers but detaches the sender's buffer. Structured cloning leaves the original usable at greater potential copy cost.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q223

**What does SharedArrayBuffer enable?**

Level: Advanced

<details><summary>Interview answer</summary>

Multiple agents can access the same backing memory. Correct coordination requires Atomics and applicable security isolation; sharing introduces race conditions.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q224

**What is an atomic read-modify-write operation?**

Level: Advanced

<details><summary>Interview answer</summary>

An indivisible update such as Atomics.add on a supported shared integer typed array. It prevents lost updates for that operation, not arbitrary multi-step invariants.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q225

**Why can't Atomics.wait block the main browser thread?**

Level: Advanced

<details><summary>Interview answer</summary>

Blocking UI execution would prevent user interaction, and browsers disallow the synchronous wait there. Worker coordination or Atomics.waitAsync where supported provides alternatives.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q226

**What is worker termination versus cooperative stop?**

Level: Intermediate

<details><summary>Interview answer</summary>

Termination forces a worker to stop and may discard work; cooperative stop lets it clean up resources and report completion. Choose based on correctness needs.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q227

**How is the Node.js event loop different from a browser event loop?**

Level: Advanced

<details><summary>Interview answer</summary>

Node uses libuv phases for timers, I/O, check and other callbacks plus microtasks and nextTick. Rendering is absent; don't assume browser scheduling examples apply unchanged.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q228

**Why can process.nextTick cause Node I/O starvation?**

Level: Advanced

<details><summary>Interview answer</summary>

Repeatedly scheduling nextTick callbacks may prevent the loop from continuing to I/O phases. Use suitable scheduling boundaries and avoid unbounded recursion.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q229

**Why should nextTick versus Promise ordering examples identify module format?**

Level: Advanced

<details><summary>Interview answer</summary>

Node ESM evaluation itself happens in a promise-related context, and scheduling observations can differ from CommonJS context. Test the stated environment.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q230

**How can heavy work be split without a worker?**

Level: Intermediate

<details><summary>Interview answer</summary>

Break it into small bounded chunks, schedule subsequent chunks as tasks and allow user input and rendering between them. Measure frame time rather than selecting arbitrary chunk size.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q231

**What is the risk of a setInterval whose work takes longer than its period?**

Level: Advanced

<details><summary>Interview answer</summary>

The jobs cannot overlap synchronously on one JS agent, but asynchronous work launched by successive callbacks can overlap and pile up. Track in-flight work or schedule after completion.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)
