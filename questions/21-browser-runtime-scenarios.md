# Browser Runtime Scenarios

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q437 · What does event.stopPropagation not stop on the current target?](#q437)
- [Q438 · Why can document.write erase a completed page?](#q438)
- [Q439 · How does an import map resolve bare module specifiers in the browser?](#q439)
- [Q440 · What is the distinction between the global object and global lexical bindings?](#q440)
- [Q441 · Why can Promise.resolve not turn an expensive synchronous callback into background computation?](#q441)
- [Q442 · How do web components separate a public API from internal DOM structure?](#q442)
- [Q443 · How should requestIdleCallback be used on a busy page?](#q443)
- [Q444 · How do transferable objects differ from shared memory between workers?](#q444)
- [Q445 · What does the browser Permissions API tell an application?](#q445)
- [Q446 · What is a Web Worker unable to access directly?](#q446)
- [Q447 · Why do browser modules need a server during local testing?](#q447)
- [Q448 · What is a JavaScript realm?](#q448)

## Q437

**What does event.stopPropagation not stop on the current target?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It prevents propagation to additional nodes, but other listeners on the same target still run unless stopImmediatePropagation is used. Neither method automatically cancels default browser behavior.

**Why it matters / practical detail:** StopPropagation prevents propagation to other nodes, but other listeners on the current target can still run. StopImmediatePropagation differs for that listener-order case.

**Hinglish:** stopPropagation aage ke nodes block karta hai, same target ke other registered listeners still run kar sakte hain. stopImmediatePropagation same-target remaining bhi rokta hai.

**Example se samjho:** stopPropagation se doosre nodes tak propagation rukti hai, same target ke listeners run ho sakte hain. Immediate version stronger hai.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q438

**Why can document.write erase a completed page?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When used after a document has finished loading, it can implicitly open a new document and replace existing content. It is also an injection-sensitive sink; ordinary DOM construction is safer.

**Why it matters / practical detail:** Calling document.write after parsing can implicitly open a new document stream and replace existing content. Use modern DOM creation or text rendering instead.

**Hinglish:** Document load ke baad document.write implicit document open karke old content replace kar sakta hai. Modern DOM methods use karo.

**Example se samjho:** Page load ke baad document.write naya stream open karke page replace kar sakta hai. DOM methods se content create/update karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q439

**How does an import map resolve bare module specifiers in the browser?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A document can provide mappings from logical module specifier strings to module URLs. The map must be processed before imports depending on those mappings; it does not rewrite arbitrary fetch requests or provide bundling.

**Why it matters / practical detail:** An import map associates bare module names with resolved URLs, allowing native browser loading without Node-style package resolution. Ensure imports match the configured mapping.

**Hinglish:** Import map bare names ko URLs se map karta hai, jaise package alias in browser module. Module graph loading se pehle map process hona chahiye.

**Example se samjho:** Import map package-like naam ko URL se map karta hai. Browser Node modules lookup nahi karta, configured mapping correct rakho.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q440

**What is the distinction between the global object and global lexical bindings?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** In a classic browser script, top-level let and const are not properties of globalThis, unlike ordinary top-level var declarations under normal global property rules. Module-level declarations remain module-scoped.

**Why it matters / practical detail:** A global lexical declaration need not be a property of the global object, unlike some classic script var behavior. Do not assume every global name appears on window.

**Hinglish:** Classic script global let/const globalThis properties nahi bante; ordinary top-level var common global property case hai. ESM declarations module scope mein hain.

**Example se samjho:** Global let/const window ki own property hona zaroori nahi. Classic var behavior alag, global object aur lexical scope distinction samjho.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q441

**Why can Promise.resolve not turn an expensive synchronous callback into background computation?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Promise microtasks still execute on the same JavaScript execution agent. Moving CPU-intensive work off that agent generally requires workers or another host mechanism; awaiting a promise alone cannot prevent UI stalls.

**Why it matters / practical detail:** Wrapping synchronous work in Promise.resolve does not move evaluation away from the calling thread. A worker or yielding chunks are needed when CPU work blocks rendering.

**Hinglish:** Promise.resolve CPU-heavy synchronous computation ko background thread mein move nahi karta. Work already same execution agent par CPU use karta hai; worker needed ho sakta hai.

**Example se samjho:** Promise.resolve expensive synchronous work ko background thread nahi banata. CPU-heavy computation ke liye worker ya task chunks use karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q442

**How do web components separate a public API from internal DOM structure?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Custom elements expose a public interface such as properties, methods, events and slots. Shadow DOM can isolate tree structure and styling rules, but is not a security sandbox.

**Why it matters / practical detail:** Custom elements expose public properties, methods and events while shadow DOM can encapsulate internal markup and styles. Encapsulation is not a security sandbox.

**Hinglish:** Custom element properties/methods/events API expose karta hai; shadow DOM internal structure/style encapsulate karta hai. Shadow DOM security boundary nahi.

**Example se samjho:** Web component public API aur internal markup separate rakhta hai. Shadow DOM structure/style encapsulation hai, untrusted code security sandbox nahi.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q443

**How should requestIdleCallback be used on a busy page?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Schedule noncritical, interruptible work and consult the deadline; it may be deferred if frames are busy. Supply a timeout when bounded scheduling is needed and feature-detect because support differs.

**Why it matters / practical detail:** Idle callbacks suit nonurgent work when the browser estimates slack, but busy pages may offer little time. Bound each chunk and use other scheduling for essential tasks.

**Hinglish:** requestIdleCallback noncritical work idle periods mein chala sakta hai; deadline inspect karke chunks use karo. Delay indefinite ho sakta hai, timeout/support check karo.

**Example se samjho:** Idle callback optional work ke liye useful hai, busy page mein delay ho sakta hai. Essential work indefinite idle availability par depend na karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q444

**How do transferable objects differ from shared memory between workers?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A transferred ArrayBuffer changes ownership and its source becomes detached. A SharedArrayBuffer remains concurrently accessible; synchronization with Atomics and relevant host security requirements matters.

**Why it matters / practical detail:** Transfer moves ownership and detaches the sender's buffer; shared memory allows simultaneous access and requires synchronization. Choose according to whether agents need concurrent access.

**Hinglish:** Transferred buffer source se detached hoke destination ownership mein jata hai; SharedArrayBuffer concurrently accessible hota hai. Shared writes synchronization require karti hain.

**Example se samjho:** Transfer ownership move karta hai; shared memory simultaneous access deti hai. Shared access mein races aur Atomics policy manage karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q445

**What does the browser Permissions API tell an application?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Where supported, it reports the current permission state for an applicable permission descriptor. It does not itself grant access; actual prompts and API-specific policy still determine permission.

**Why it matters / practical detail:** The Permissions API reports a state for supported permission names; granted does not guarantee every operation succeeds. Device state and other policy checks can still matter.

**Hinglish:** Permissions API applicable descriptor ka granted/denied/prompt status report kar sakta hai. Permission grant khud nahi karta aur actual API policy still applies.

**Example se samjho:** Permissions API granted/prompt/denied state batata hai, actual API action guaranteed success nahi. Device/policy runtime state check karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q446

**What is a Web Worker unable to access directly?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A dedicated worker runs without direct access to the page DOM and communicates through messages or deliberately shared memory. It has a worker global context with a different API surface.

**Why it matters / practical detail:** Workers lack direct DOM access and a normal window global, but can use supported worker APIs and postMessage. UI updates remain main-thread responsibility.

**Hinglish:** Dedicated Web Worker page DOM ko direct access nahi karta. Main thread se messages exchange karke UI update karwana hota hai.

**Example se samjho:** Worker DOM/window directly access nahi karta, supported worker APIs aur messages use karta hai. UI update main thread par karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q447

**Why do browser modules need a server during local testing?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Loading a module graph directly from file URLs can run into origin and module fetch restrictions that differ from a served site. Use a local HTTP server and correct MIME types to model deployment accurately.

**Why it matters / practical detail:** Loading native modules from file URLs often triggers origin and loading restrictions unlike HTTP. A local static server provides realistic URL and origin behavior.

**Hinglish:** file URLs ke origin restrictions aur module fetch MIME rules actual hosting se differ kar sakte hain. Local HTTP server par test karo.

**Example se samjho:** file URL se module load origin/security restrictions ke kaaran fail ho sakta hai. Local HTTP server se deployment-jaisa module resolution test karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q448

**What is a JavaScript realm?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It groups a global environment and intrinsic objects such as its own Array and Error constructors. Objects crossing realms can therefore fail constructor identity tests while retaining their underlying built-in brand.

**Why it matters / practical detail:** A realm has distinct global environment and intrinsic constructors such as Array and Error. Cross-realm values may fail identity-based checks even when their underlying types are valid.

**Hinglish:** Realm apna global environment aur intrinsic constructors rakhta hai. Cross-realm object ka instanceof fail ho sakta hai, brand-preserving checks fir bhi work.

**Example se samjho:** Har realm ka global environment aur built-in constructors alag identities rakhte hain. Cross-realm values instanceof fail kar sakti hain, brand check useful hai.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)
