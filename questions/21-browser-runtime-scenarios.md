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

**Hinglish:** stopPropagation aage ke nodes block karta hai, same target ke other registered listeners still run kar sakte hain. stopImmediatePropagation same-target remaining bhi rokta hai.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q438

**Why can document.write erase a completed page?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When used after a document has finished loading, it can implicitly open a new document and replace existing content. It is also an injection-sensitive sink; ordinary DOM construction is safer.

**Hinglish:** Document load ke baad document.write implicit document open karke old content replace kar sakta hai. Modern DOM methods use karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q439

**How does an import map resolve bare module specifiers in the browser?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A document can provide mappings from logical module specifier strings to module URLs. The map must be processed before imports depending on those mappings; it does not rewrite arbitrary fetch requests or provide bundling.

**Hinglish:** Import map bare names ko URLs se map karta hai, jaise package alias in browser module. Module graph loading se pehle map process hona chahiye.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q440

**What is the distinction between the global object and global lexical bindings?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** In a classic browser script, top-level let and const are not properties of globalThis, unlike ordinary top-level var declarations under normal global property rules. Module-level declarations remain module-scoped.

**Hinglish:** Classic script global let/const globalThis properties nahi bante; ordinary top-level var common global property case hai. ESM declarations module scope mein hain.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q441

**Why can Promise.resolve not turn an expensive synchronous callback into background computation?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Promise microtasks still execute on the same JavaScript execution agent. Moving CPU-intensive work off that agent generally requires workers or another host mechanism; awaiting a promise alone cannot prevent UI stalls.

**Hinglish:** Promise.resolve CPU-heavy synchronous computation ko background thread mein move nahi karta. Work already same execution agent par CPU use karta hai; worker needed ho sakta hai.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q442

**How do web components separate a public API from internal DOM structure?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Custom elements expose a public interface such as properties, methods, events and slots. Shadow DOM can isolate tree structure and styling rules, but is not a security sandbox.

**Hinglish:** Custom element properties/methods/events API expose karta hai; shadow DOM internal structure/style encapsulate karta hai. Shadow DOM security boundary nahi.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q443

**How should requestIdleCallback be used on a busy page?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Schedule noncritical, interruptible work and consult the deadline; it may be deferred if frames are busy. Supply a timeout when bounded scheduling is needed and feature-detect because support differs.

**Hinglish:** requestIdleCallback noncritical work idle periods mein chala sakta hai; deadline inspect karke chunks use karo. Delay indefinite ho sakta hai, timeout/support check karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q444

**How do transferable objects differ from shared memory between workers?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A transferred ArrayBuffer changes ownership and its source becomes detached. A SharedArrayBuffer remains concurrently accessible; synchronization with Atomics and relevant host security requirements matters.

**Hinglish:** Transferred buffer source se detached hoke destination ownership mein jata hai; SharedArrayBuffer concurrently accessible hota hai. Shared writes synchronization require karti hain.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q445

**What does the browser Permissions API tell an application?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Where supported, it reports the current permission state for an applicable permission descriptor. It does not itself grant access; actual prompts and API-specific policy still determine permission.

**Hinglish:** Permissions API applicable descriptor ka granted/denied/prompt status report kar sakta hai. Permission grant khud nahi karta aur actual API policy still applies.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q446

**What is a Web Worker unable to access directly?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A dedicated worker runs without direct access to the page DOM and communicates through messages or deliberately shared memory. It has a worker global context with a different API surface.

**Hinglish:** Dedicated Web Worker page DOM ko direct access nahi karta. Main thread se messages exchange karke UI update karwana hota hai.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q447

**Why do browser modules need a server during local testing?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Loading a module graph directly from file URLs can run into origin and module fetch restrictions that differ from a served site. Use a local HTTP server and correct MIME types to model deployment accurately.

**Hinglish:** file URLs ke origin restrictions aur module fetch MIME rules actual hosting se differ kar sakte hain. Local HTTP server par test karo.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q448

**What is a JavaScript realm?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It groups a global environment and intrinsic objects such as its own Array and Error constructors. Objects crossing realms can therefore fail constructor identity tests while retaining their underlying built-in brand.

**Hinglish:** Realm apna global environment aur intrinsic constructors rakhta hai. Cross-realm object ka instanceof fail ho sakta hai, brand-preserving checks fir bhi work.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)
