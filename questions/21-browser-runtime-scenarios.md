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

It prevents propagation to additional nodes, but other listeners on the same target still run unless stopImmediatePropagation is used. Neither method automatically cancels default browser behavior.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q438

**Why can document.write erase a completed page?**

Level: Intermediate

<details><summary>Interview answer</summary>

When used after a document has finished loading, it can implicitly open a new document and replace existing content. It is also an injection-sensitive sink; ordinary DOM construction is safer.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q439

**How does an import map resolve bare module specifiers in the browser?**

Level: Intermediate

<details><summary>Interview answer</summary>

A document can provide mappings from logical module specifier strings to module URLs. The map must be processed before imports depending on those mappings; it does not rewrite arbitrary fetch requests or provide bundling.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q440

**What is the distinction between the global object and global lexical bindings?**

Level: Intermediate

<details><summary>Interview answer</summary>

In a classic browser script, top-level let and const are not properties of globalThis, unlike ordinary top-level var declarations under normal global property rules. Module-level declarations remain module-scoped.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q441

**Why can Promise.resolve not turn an expensive synchronous callback into background computation?**

Level: Advanced

<details><summary>Interview answer</summary>

Promise microtasks still execute on the same JavaScript execution agent. Moving CPU-intensive work off that agent generally requires workers or another host mechanism; awaiting a promise alone cannot prevent UI stalls.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q442

**How do web components separate a public API from internal DOM structure?**

Level: Intermediate

<details><summary>Interview answer</summary>

Custom elements expose a public interface such as properties, methods, events and slots. Shadow DOM can isolate tree structure and styling rules, but is not a security sandbox.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q443

**How should requestIdleCallback be used on a busy page?**

Level: Advanced

<details><summary>Interview answer</summary>

Schedule noncritical, interruptible work and consult the deadline; it may be deferred if frames are busy. Supply a timeout when bounded scheduling is needed and feature-detect because support differs.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q444

**How do transferable objects differ from shared memory between workers?**

Level: Advanced

<details><summary>Interview answer</summary>

A transferred ArrayBuffer changes ownership and its source becomes detached. A SharedArrayBuffer remains concurrently accessible; synchronization with Atomics and relevant host security requirements matters.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q445

**What does the browser Permissions API tell an application?**

Level: Intermediate

<details><summary>Interview answer</summary>

Where supported, it reports the current permission state for an applicable permission descriptor. It does not itself grant access; actual prompts and API-specific policy still determine permission.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q446

**What is a Web Worker unable to access directly?**

Level: Intermediate

<details><summary>Interview answer</summary>

A dedicated worker runs without direct access to the page DOM and communicates through messages or deliberately shared memory. It has a worker global context with a different API surface.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q447

**Why do browser modules need a server during local testing?**

Level: Advanced

<details><summary>Interview answer</summary>

Loading a module graph directly from file URLs can run into origin and module fetch restrictions that differ from a served site. Use a local HTTP server and correct MIME types to model deployment accurately.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)

---

## Q448

**What is a JavaScript realm?**

Level: Intermediate

<details><summary>Interview answer</summary>

It groups a global environment and intrinsic objects such as its own Array and Error constructors. Objects crossing realms can therefore fail constructor identity tests while retaining their underlying built-in brand.

</details>

[Back to chapter](#browser-runtime-scenarios) · [All topics](../README.md#interview-theory)
