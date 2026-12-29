# Event Loop Concurrency

[All questions](../../../README.md#question-index) · [Original detailed chapter](../../../questions/10-event-loop-concurrency.md)

## Questions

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

## Answers

### Q214

**Is the browser's JavaScript engine the entire event loop?**

Level: Beginner

**English:** No. The host coordinates tasks, microtasks, input, timers and rendering. ECMAScript defines language execution and jobs, but browsers define scheduling rules.

**Concept diagram**

```text
Browser event loop (simplified)
  Task (timer, input, script) -> JS call stack runs
                  | stack becomes empty
                  v
  Microtask checkpoint -> drain promise reactions / queueMicrotask
                  | when applicable
                  v
  Rendering opportunity -> next task
```

**Hinglish:** JS engine language execution karta hai, browser host event loop tasks, rendering aur APIs coordinate karta hai. Dono layers identify karo.

### Q215

**What is run-to-completion execution?**

Level: Intermediate

**English:** A JavaScript job executes synchronously until it returns or suspends. Other tasks do not interrupt ordinary same-agent synchronous code halfway through.

**Hinglish:** Ek running JS task apna stack complete karta hai before another queued task enters same agent. Callbacks synchronous invocation ke through reenter kar sakte hain.

### Q216

**When do promise reactions normally execute in a browser?**

Level: Intermediate

**English:** They are microtasks processed at a microtask checkpoint after the current synchronous work, before moving to a later ordinary task.

**Illustration:** Microtask queued during reaction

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

**Expected JSON:** ["first","second","nested"]

**Hinglish:** Promise reactions microtasks mein queue hoti hain; current JS stack complete hone par checkpoint mein normally run, next task se pehle.

### Q217

**What is queueMicrotask for?**

Level: Intermediate

**English:** It schedules a callback at the microtask checkpoint. It is useful for deferring work within an event-loop turn without the semantics of a promise rejection.

**Hinglish:** queueMicrotask callback ko microtask queue mein schedule karta hai. Promise bridge ke bina post-current synchronous work organize kar sakte ho.

### Q218

**How can recursively scheduled microtasks starve the UI?**

Level: Advanced

**English:** If each microtask adds another continuously, the queue may never drain. Rendering and ordinary tasks then cannot progress; yield bounded chunks to later tasks.

**Hinglish:** Microtask checkpoint queue empty hone tak run karta hai. Agar har microtask nayi microtask queue kare, rendering aur timers delay ho sakte hain.

### Q219

**Does setTimeout guarantee exact execution time?**

Level: Intermediate

**English:** It establishes a delay after which the callback becomes eligible, not an exact deadline. Busy code, throttling and host policies can postpone execution.

**Illustration:** Timer versus microtask

```js
const a = [];
setTimeout(() => a.push('timer'), 0);
queueMicrotask(() => a.push('micro'));
a.push('sync');
await new Promise((r) => setTimeout(r, 10));
return a;
```

**Expected JSON:** ["sync","micro","timer"]

**Hinglish:** setTimeout delay minimum scheduling threshold hai, exact clock guarantee nahi. Busy stack, throttling aur host policies callback delay kar sakti hain.

### Q220

**What is requestAnimationFrame useful for?**

Level: Intermediate

**English:** It schedules visual updates before an upcoming repaint in a browser context. Use the provided timestamp and avoid assuming fixed 60Hz frames.

**Hinglish:** requestAnimationFrame rendering se pehle callback schedule karta hai. Animation progress timestamp se calculate karo, fixed frame interval assume mat karo.

### Q221

**What is the use case for a dedicated Web Worker?**

Level: Intermediate

**English:** Run substantial computational work away from the main UI thread. Workers lack direct DOM access and communicate via structured-clone messages or permitted shared memory.

**Hinglish:** Dedicated worker CPU-heavy work separate agent mein chala sakta hai. Main DOM responsive rahe, messages ke through results exchange karo.

### Q222

**What tradeoff applies when transferring large worker buffers?**

Level: Advanced

**English:** Transfer avoids copying ownership of supported buffers but detaches the sender's buffer. Structured cloning leaves the original usable at greater potential copy cost.

**Hinglish:** Transferable buffers large copies avoid kar sakte hain, but source ownership relinquish hoti hai aur old buffer detached. Shared memory different tradeoff hai.

### Q223

**What does SharedArrayBuffer enable?**

Level: Advanced

**English:** Multiple agents can access the same backing memory. Correct coordination requires Atomics and applicable security isolation; sharing introduces race conditions.

**Hinglish:** SharedArrayBuffer agents ko same underlying bytes access karne deta hai. Data races avoid karne ke liye Atomics aur proper synchronization chahiye.

### Q224

**What is an atomic read-modify-write operation?**

Level: Advanced

**English:** An indivisible update such as Atomics.add on a supported shared integer typed array. It prevents lost updates for that operation, not arbitrary multi-step invariants.

**Hinglish:** Atomics.add jaise operation read aur update ko single indivisible step banata hai, jisse concurrent increments lost update nahi karte.

### Q225

**Why can't Atomics.wait block the main browser thread?**

Level: Advanced

**English:** Blocking UI execution would prevent user interaction, and browsers disallow the synchronous wait there. Worker coordination or Atomics.waitAsync where supported provides alternatives.

**Hinglish:** Browser main thread blocking UI freeze karega; Atomics.wait wahan disallowed hai. Workers ya supported waitAsync API consider karo.

### Q226

**What is worker termination versus cooperative stop?**

Level: Intermediate

**English:** Termination forces a worker to stop and may discard work; cooperative stop lets it clean up resources and report completion. Choose based on correctness needs.

**Hinglish:** terminate worker immediately stop karta hai, cleanup guaranteed nahi. Cooperative stop message worker ko state flush aur resource release ka chance deta hai.

### Q227

**How is the Node.js event loop different from a browser event loop?**

Level: Advanced

**English:** Node uses libuv phases for timers, I/O, check and other callbacks plus microtasks and nextTick. Rendering is absent; don't assume browser scheduling examples apply unchanged.

**Hinglish:** Node libuv event-loop phases, filesystem/network I/O aur nextTick queue use karta hai; browser rendering aur Web API tasks focus karta hai.

### Q228

**Why can process.nextTick cause Node I/O starvation?**

Level: Advanced

**English:** Repeatedly scheduling nextTick callbacks may prevent the loop from continuing to I/O phases. Use suitable scheduling boundaries and avoid unbounded recursion.

**Hinglish:** nextTick recursive scheduling Node ke I/O phases ko starve kar sakti hai. Long work chunks ko appropriate yielding mechanism se break karo.

### Q229

**Why should nextTick versus Promise ordering examples identify module format?**

Level: Advanced

**English:** Node ESM evaluation itself happens in a promise-related context, and scheduling observations can differ from CommonJS context. Test the stated environment.

**Hinglish:** CommonJS aur ESM evaluation contexts microtask scheduling differ kar sakte hain. nextTick vs promise ordering predict karne se pehle runtime/module format specify karo.

### Q230

**How can heavy work be split without a worker?**

Level: Intermediate

**English:** Break it into small bounded chunks, schedule subsequent chunks as tasks and allow user input and rendering between them. Measure frame time rather than selecting arbitrary chunk size.

**Hinglish:** Work small batches mein divide karo aur task scheduler/timer through yield karo, jisse browser render aur input process kar sake.

### Q231

**What is the risk of a setInterval whose work takes longer than its period?**

Level: Advanced

**English:** The jobs cannot overlap synchronously on one JS agent, but asynchronous work launched by successive callbacks can overlap and pile up. Track in-flight work or schedule after completion.

**Hinglish:** Interval callback work period se lamba ho toh callbacks delay ya bunch ho sakte hain. Async overlap prevent karne ke liye recursive timeout/guard use karo.
