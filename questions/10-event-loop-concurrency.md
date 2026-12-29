# Event Loop Concurrency

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

### Quick comparison cheat sheet

| Queue | Priority | Examples |
|---|---|---|
| Call Stack | Immediate (Run-to-completion) | Sync function frames |
| Microtask Queue | Drains completely after each task | `Promise.then`, `queueMicrotask`, `MutationObserver` |
| Macrotask Queue | One task per loop tick | `setTimeout`, `setInterval`, I/O, UI events |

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

**English:** No. The host coordinates tasks, microtasks, input, timers and rendering. ECMAScript defines language execution and jobs, but browsers define scheduling rules.

**Why it matters / practical detail:** A browser schedules input events, timers, rendering opportunities and microtask checkpoints around language execution. Understanding the host model is necessary to explain UI responsiveness beyond ECMAScript semantics.

**Hinglish:** JS engine language execution karta hai, browser host event loop tasks, rendering aur APIs coordinate karta hai. Dono layers identify karo.

**Example se samjho:** Browser host input, timer, paint aur microtask checkpoint schedule karta hai. Sirf JS language specification se poori UI scheduling explain nahi hoti.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q215

**What is run-to-completion execution?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A JavaScript job executes synchronously until it returns or suspends. Other tasks do not interrupt ordinary same-agent synchronous code halfway through.

**Why it matters / practical detail:** A long synchronous callback blocks other script tasks from interleaving on that same agent until it returns. Split heavy work or use workers so input and rendering can remain responsive.

**Hinglish:** Ek running JS task apna stack complete karta hai before another queued task enters same agent. Callbacks synchronous invocation ke through reenter kar sakte hain.

**Example se samjho:** Long synchronous callback complete hone tak same agent par dusre script tasks interleave nahi karte. Heavy work ko split ya worker par shift karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q216

**When do promise reactions normally execute in a browser?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They are microtasks processed at a microtask checkpoint after the current synchronous work, before moving to a later ordinary task.

**Why it matters / practical detail:** After current script execution unwinds, the browser performs a microtask checkpoint before later tasks, including timer callbacks. A promise handler queued during a microtask can run in the same checkpoint.

**Runnable illustration — Microtask queued during reaction**

```js
const a = [];
Promise.resolve().then(() => {
  a.push('first');
  queueMicrotask(() => a.push('nested'));
});
queueMicrotask(() => a.push('second'));
await new Promise((r) => setTimeout(r, 0));
return a;
```

**Expected JSON:**

```json
["first","second","nested"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o097)

**Hinglish:** Promise reactions microtasks mein queue hoti hain; current JS stack complete hone par checkpoint mein normally run, next task se pehle.

**Example se samjho:** Current script khatam hone ke baad microtask checkpoint hota hai, later timers se pehle. Microtask ke andar queued promise handler bhi same checkpoint mein run ho sakta hai.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q217

**What is queueMicrotask for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It schedules a callback at the microtask checkpoint. It is useful for deferring work within an event-loop turn without the semantics of a promise rejection.

**Why it matters / practical detail:** QueueMicrotask schedules a small continuation after the current stack without constructing a temporary promise. Unlike a timer callback, it participates in the microtask checkpoint.

**Hinglish:** queueMicrotask callback ko microtask queue mein schedule karta hai. Promise bridge ke bina post-current synchronous work organize kar sakte ho.

**Example se samjho:** queueMicrotask current stack ke baad small continuation queue karta hai, timer task nahi. Temporary resolved promise create karne ki need nahi.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q218

**How can recursively scheduled microtasks starve the UI?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** If each microtask adds another continuously, the queue may never drain. Rendering and ordinary tasks then cannot progress; yield bounded chunks to later tasks.

**Why it matters / practical detail:** A microtask that continually queues another microtask can postpone later tasks and painting. Yield using task-level scheduling or chunk work to avoid starving the browser.

**Hinglish:** Microtask checkpoint queue empty hone tak run karta hai. Agar har microtask nayi microtask queue kare, rendering aur timers delay ho sakte hain.

**Example se samjho:** Har microtask agla microtask queue kare toh timer/input/rendering starve ho sakte hain. Long work ko task-level chunks mein yield karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q219

**Does setTimeout guarantee exact execution time?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It establishes a delay after which the callback becomes eligible, not an exact deadline. Busy code, throttling and host policies can postpone execution.

**Why it matters / practical detail:** Timers represent a minimum delay plus host scheduling constraints; background tabs and busy scripts can delay execution further. Measure elapsed time when timing accuracy matters.

**Runnable illustration — Timer versus microtask**

```js
const a = [];
setTimeout(() => a.push('timer'), 0);
queueMicrotask(() => a.push('micro'));
a.push('sync');
await new Promise((r) => setTimeout(r, 10));
return a;
```

**Expected JSON:**

```json
["sync","micro","timer"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o098)

**Hinglish:** setTimeout delay minimum scheduling threshold hai, exact clock guarantee nahi. Busy stack, throttling aur host policies callback delay kar sakti hain.

**Example se samjho:** setTimeout exact execution moment promise nahi karta. Busy thread/background tab delay badha sakte hain; elapsed clock se actual duration calculate karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q220

**What is requestAnimationFrame useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It schedules visual updates before an upcoming repaint in a browser context. Use the provided timestamp and avoid assuming fixed 60Hz frames.

**Why it matters / practical detail:** RequestAnimationFrame aligns visual updates with a browser rendering opportunity and supplies a timestamp. Use elapsed time instead of assuming a fixed frame rate across displays.

**Hinglish:** requestAnimationFrame rendering se pehle callback schedule karta hai. Animation progress timestamp se calculate karo, fixed frame interval assume mat karo.

**Example se samjho:** requestAnimationFrame painting se aligned callback deta hai. Animation step ko timestamp se calculate karo, fixed 60 FPS assume na karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q221

**What is the use case for a dedicated Web Worker?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Run substantial computational work away from the main UI thread. Workers lack direct DOM access and communicate via structured-clone messages or permitted shared memory.

**Why it matters / practical detail:** A Web Worker can move CPU-intensive parsing or numerical computation away from the UI thread. Its isolated global environment cannot directly manipulate the document; pass messages to update UI.

**Hinglish:** Dedicated worker CPU-heavy work separate agent mein chala sakta hai. Main DOM responsive rahe, messages ke through results exchange karo.

**Example se samjho:** Worker heavy computation UI thread se offload karta hai. DOM directly access nahi hota, result message bhejkar main thread UI update kare.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q222

**What tradeoff applies when transferring large worker buffers?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Transfer avoids copying ownership of supported buffers but detaches the sender's buffer. Structured cloning leaves the original usable at greater potential copy cost.

**Why it matters / practical detail:** Transferring a buffer can avoid an expensive copy between main thread and worker, but ownership moves and the sender loses usable contents. Clone when both sides need independent buffers.

**Hinglish:** Transferable buffers large copies avoid kar sakte hain, but source ownership relinquish hoti hai aur old buffer detached. Shared memory different tradeoff hai.

**Example se samjho:** Large buffer transfer copy bachata hai, par sender ke paas detached buffer reh jaata hai. Dono jagah data chahiye toh clone karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q223

**What does SharedArrayBuffer enable?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Multiple agents can access the same backing memory. Correct coordination requires Atomics and applicable security isolation; sharing introduces race conditions.

**Why it matters / practical detail:** Shared memory enables communication without transferring ownership, but simultaneous updates introduce races and require an explicit synchronization strategy. Browser security isolation requirements may restrict availability.

**Hinglish:** SharedArrayBuffer agents ko same underlying bytes access karne deta hai. Data races avoid karne ke liye Atomics aur proper synchronization chahiye.

**Example se samjho:** SharedArrayBuffer se memory share kar sakte ho, par simultaneous access races create karta hai. Atomics coordination aur required security isolation check karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q224

**What is an atomic read-modify-write operation?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** An indivisible update such as Atomics.add on a supported shared integer typed array. It prevents lost updates for that operation, not arbitrary multi-step invariants.

**Why it matters / practical detail:** Reading, incrementing and writing separately can lose updates when agents race. An atomic operation combines those steps under the supported shared-memory semantics.

**Hinglish:** Atomics.add jaise operation read aur update ko single indivisible step banata hai, jisse concurrent increments lost update nahi karte.

**Example se samjho:** Read/increment/write separately karoge toh concurrent updates lose ho sakte hain. Atomics.add jaise operation supported shared memory par indivisible update karta hai.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q225

**Why can't Atomics.wait block the main browser thread?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Blocking UI execution would prevent user interaction, and browsers disallow the synchronous wait there. Worker coordination or Atomics.waitAsync where supported provides alternatives.

**Why it matters / practical detail:** Blocking the main browser thread would prevent input and rendering work; wait is restricted in that context. Use asynchronous coordination or move blocking coordination to an eligible worker.

**Hinglish:** Browser main thread blocking UI freeze karega; Atomics.wait wahan disallowed hai. Workers ya supported waitAsync API consider karo.

**Example se samjho:** Main browser thread block hogi toh UI freeze hoga, Atomics.wait wahan restricted hai. Async coordination ya eligible worker use karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q226

**What is worker termination versus cooperative stop?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Termination forces a worker to stop and may discard work; cooperative stop lets it clean up resources and report completion. Choose based on correctness needs.

**Why it matters / practical detail:** Termination immediately discards a worker's execution and state; cooperative stop allows it to acknowledge cancellation and release resources first. Choose based on whether cleanup or a prompt hard stop is required.

**Hinglish:** terminate worker immediately stop karta hai, cleanup guaranteed nahi. Cooperative stop message worker ko state flush aur resource release ka chance deta hai.

**Example se samjho:** terminate worker ko abruptly stop karta hai, cooperative stop cleanup ka mauka deta hai. Task ke resource handling aur responsiveness ke hisab se choose karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q227

**How is the Node.js event loop different from a browser event loop?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Node uses libuv phases for timers, I/O, check and other callbacks plus microtasks and nextTick. Rendering is absent; don't assume browser scheduling examples apply unchanged.

**Why it matters / practical detail:** Node schedules libuv phases and JavaScript jobs around asynchronous I/O rather than browser rendering. Timer and immediate ordering examples should name the runtime and invocation context.

**Hinglish:** Node libuv event-loop phases, filesystem/network I/O aur nextTick queue use karta hai; browser rendering aur Web API tasks focus karta hai.

**Example se samjho:** Node event loop libuv phases aur I/O schedule karta hai, browser painting nahi. Timer/immediate order explain karte waqt exact context mention karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q228

**Why can process.nextTick cause Node I/O starvation?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Repeatedly scheduling nextTick callbacks may prevent the loop from continuing to I/O phases. Use suitable scheduling boundaries and avoid unbounded recursion.

**Why it matters / practical detail:** A chain of nextTick callbacks can run ahead of normal I/O progress, potentially preventing a server from receiving or processing requests. Avoid recursive nextTick scheduling for long batches.

**Hinglish:** nextTick recursive scheduling Node ke I/O phases ko starve kar sakti hai. Long work chunks ko appropriate yielding mechanism se break karo.

**Example se samjho:** Recursive nextTick callback I/O processing postpone kar sakta hai. Long batch mein bounded work aur proper task-level yield use karo.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q229

**Why should nextTick versus Promise ordering examples identify module format?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Node ESM evaluation itself happens in a promise-related context, and scheduling observations can differ from CommonJS context. Test the stated environment.

**Why it matters / practical detail:** CommonJS top-level execution and ESM evaluation can enter different scheduling contexts, making simplistic nextTick-versus-promise ordering examples misleading. Reproduce them using the stated Node version and file format.

**Hinglish:** CommonJS aur ESM evaluation contexts microtask scheduling differ kar sakte hain. nextTick vs promise ordering predict karne se pehle runtime/module format specify karo.

**Example se samjho:** CJS aur ESM top-level evaluation context alag ho sakta hai, isliye ordering demo mein file extension/module format aur Node version clear rakho.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q230

**How can heavy work be split without a worker?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Break it into small bounded chunks, schedule subsequent chunks as tasks and allow user input and rendering between them. Measure frame time rather than selecting arbitrary chunk size.

**Why it matters / practical detail:** A chunked algorithm can process a bounded number of records per task and yield between chunks, allowing pending input and rendering to proceed. Track progress and cancellation across chunks.

**Hinglish:** Work small batches mein divide karo aur task scheduler/timer through yield karo, jisse browser render aur input process kar sake.

**Example se samjho:** Heavy list processing ko bounded chunks mein divide karke tasks ke beech yield karo. Progress aur cancellation ka state preserve rehna chahiye.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)

---

## Q231

**What is the risk of a setInterval whose work takes longer than its period?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The jobs cannot overlap synchronously on one JS agent, but asynchronous work launched by successive callbacks can overlap and pile up. Track in-flight work or schedule after completion.

**Why it matters / practical detail:** Intervals are not a guarantee that an operation finishes before the next scheduled execution. For asynchronous polling, schedule the next attempt after the previous finishes or use an explicit in-flight guard.

**Hinglish:** Interval callback work period se lamba ho toh callbacks delay ya bunch ho sakte hain. Async overlap prevent karne ke liye recursive timeout/guard use karo.

**Example se samjho:** Interval async request complete hone ka wait nahi karta. Polling mein overlapping requests avoid karne ke liye completion ke baad schedule ya in-flight guard rakho.

</details>

[Back to chapter](#event-loop-concurrency) · [All topics](../README.md#interview-theory)
