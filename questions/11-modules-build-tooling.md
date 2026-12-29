# Modules Build Tooling

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q232 · What does an ECMAScript module provide?](#q232)
- [Q233 · What distinguishes a named export from a default export?](#q233)
- [Q234 · When is dynamic import appropriate?](#q234)
- [Q235 · What happens when ESM modules form a cycle?](#q235)
- [Q236 · How does top-level await affect dependents?](#q236)
- [Q237 · What does import.meta.url represent?](#q237)
- [Q238 · What is a bare module specifier?](#q238)
- [Q239 · Why is CommonJS require not identical to import?](#q239)
- [Q240 · What do package.json type and .mjs influence in Node?](#q240)
- [Q241 · What is package exports used for?](#q241)
- [Q242 · What is tree shaking meant to eliminate?](#q242)
- [Q243 · Why must sideEffects metadata be accurate?](#q243)
- [Q244 · What is code splitting?](#q244)
- [Q245 · What does transpilation solve that polyfills do not?](#q245)
- [Q246 · What are source maps used for?](#q246)
- [Q247 · How do npm install and npm ci differ for reproducibility?](#q247)
- [Q248 · Why should you audit distinct dependency environments?](#q248)
- [Q249 · What is dependency confusion in package resolution?](#q249)

## Q232

**What does an ECMAScript module provide?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Explicit import/export bindings, module scope and strict semantics. The host handles module loading and resolution according to its environment.

**Hinglish:** ES module reusable exports/imports, module scope, strict mode aur statically analyzable dependency declarations provide karta hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q233

**What distinguishes a named export from a default export?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Named exports use exported identifiers selected by importers; a default export uses the default export name and permits arbitrary local naming in imports.

**Hinglish:** Named exports multiple names provide karte hain, import name match ya alias hota hai. Default ek distinguished export hai jiska local import name choose kar sakte ho.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q234

**When is dynamic import appropriate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When a module should load on demand or based on a runtime expression. It returns a promise for a module namespace; failures must be handled.

**Hinglish:** import() asynchronous module loading karta hai. Optional feature, route ya expensive module ko user demand par load karna initial bundle reduce karta hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q235

**What happens when ESM modules form a cycle?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Modules are linked before evaluation, allowing live references. Reading a dependency's lexical binding before initialization can throw; restructure cycles when initialization order matters.

**Hinglish:** ESM cycles allowed hain via live bindings, lekin initialization se pehle dependent binding access TDZ error de sakta hai. Cycle simplify karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q236

**How does top-level await affect dependents?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A dependent module's evaluation waits for required asynchronous dependency initialization. Cyclic asynchronous dependencies can complicate startup and may deadlock or fail.

**Hinglish:** Top-level await async module evaluation banata hai; dependent modules ko completion tak wait karna pad sakta hai. Startup chain aur cycles watch karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q237

**What does import.meta.url represent?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A host-provided URL identifying the module in common environments. It can help resolve module-relative resources without assuming the process working directory.

**Hinglish:** import.meta.url current module ka host-provided URL hai. Relative resource lookup mein new URL(path,import.meta.url) useful hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q238

**What is a bare module specifier?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A specifier like a package name rather than a relative path or URL. Browsers usually require import-map resolution; Node and bundlers have their own resolution systems.

**Hinglish:** Bare specifier package-style name hai jaise 'react', relative URL nahi. Node resolver, bundler ya browser import map isko resolve karta hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q239

**Why is CommonJS require not identical to import?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Require is generally a synchronous runtime loader returning exports; static ESM imports are linked and expose live bindings. Interoperability depends on host and module format.

**Hinglish:** CommonJS require historical synchronous module loader hai; ESM static imports, live bindings aur async graph rules use karta hai. Interop host-specific hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q240

**What do package.json type and .mjs influence in Node?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They affect how Node interprets JavaScript files as ESM or CommonJS. Explicit .mjs is ESM, .cjs is CommonJS, and .js interpretation depends on package context and current Node rules.

**Hinglish:** Node .mjs ko ESM aur .cjs ko CommonJS treat karta hai; .js interpretation package type aur supported detection rules par depend kar sakti hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q241

**What is package exports used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It defines supported public package entry points and can provide condition-specific mappings. Consumers should avoid undeclared internal paths.

**Hinglish:** Package exports allowed entry points/subpaths aur conditional targets declare karta hai. Internal paths unintentionally public expose hone se rokte hain.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q242

**What is tree shaking meant to eliminate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Build-time analysis removes unused parts of modules when safe. Dynamic patterns and side effects can limit removal.

**Hinglish:** Tree shaking statically unused export code remove karne ka build optimization hai; dynamic references aur side effects elimination limit kar sakte hain.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q243

**Why must sideEffects metadata be accurate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Bundlers may remove modules treated as side-effect free. Incorrect metadata can accidentally drop style imports, global registrations or polyfills.

**Hinglish:** sideEffects false galat mark karoge toh bundler needed import initialization/CSS hata sakta hai. Metadata only accurate side-effect-free modules ke liye rakho.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q244

**What is code splitting?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Producing separate bundles or chunks that can load when required. It reduces initial transfer but adds loading boundaries and possible network waterfalls.

**Hinglish:** Code splitting bundle ko chunks mein todta hai, route/feature demand par load hota hai. Too many small chunks network overhead badha sakte hain.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q245

**What does transpilation solve that polyfills do not?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Transpilation rewrites source syntax for target engines. Polyfills supply missing runtime features; transformed syntax alone cannot implement every absent API.

**Hinglish:** Transpilation unsupported syntax ko compatible code mein transform karta hai. Polyfill missing runtime method provide karta hai; dono different problems solve karte hain.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q246

**What are source maps used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They map transformed code locations back to original sources for debugging. Publishing them can expose original source, so choose an appropriate error-reporting and deployment policy.

**Hinglish:** Source maps transformed/minified stack line ko original source location se map karte hain. Production mein exposure aur privacy policy consider karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q247

**How do npm install and npm ci differ for reproducibility?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Npm ci expects a synchronized lockfile and installs the locked dependency tree for clean environments. Npm install may update dependency selections or lockfile metadata.

**Hinglish:** npm ci existing lockfile ke exact dependency graph install karta hai aur mismatch fail karta hai. npm install lockfile update kar sakta hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q248

**Why should you audit distinct dependency environments?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Development, CI, browser bundles and server runtime can have different reachable dependency sets. Review actual exposure and update vulnerable packages without blindly applying breaking automatic fixes.

**Hinglish:** Build-time dependencies aur production runtime dependencies ki risk surface alag hai. CI scripts, deployment artifact aur dependency usage separately audit karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q249

**What is dependency confusion in package resolution?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A package manager may select a malicious public package with a name meant for a private registry. Use scoped names, configured registries and explicit trust controls.

**Hinglish:** Dependency confusion wrong registry se same package name install kara sakti hai. Scoped private packages aur trusted registry configuration maintain karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)
