# Modules Build Tooling

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

### Quick comparison cheat sheet

| Feature | ES Modules (`import`) | CommonJS (`require`) |
|---|---|---|
| Loading | Static / Async | Synchronous / Dynamic |
| Bindings | Live read-only | Value copy at load |
| Top-level `await` | Supported | Not supported |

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

**Why it matters / practical detail:** A module keeps declarations scoped and exposes selected bindings with explicit imports and exports, allowing dependencies to be analyzed before evaluation. It does not imply automatic bundling or network loading in every host.

**Hinglish:** ES module reusable exports/imports, module scope, strict mode aur statically analyzable dependency declarations provide karta hai.

**Example se samjho:** Module file scope aur explicit dependency interface deta hai. Host module loading handle karta hai, bundling automatic nahi hoti.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q233

**What distinguishes a named export from a default export?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Named exports use exported identifiers selected by importers; a default export uses the default export name and permits arbitrary local naming in imports.

**Why it matters / practical detail:** Named exports support explicit, discoverable symbols, while a default export can be imported under a consumer-chosen name. Choose a consistent API convention rather than mixing formats unpredictably.

**Hinglish:** Named exports multiple names provide karte hain, import name match ya alias hota hai. Default ek distinguished export hai jiska local import name choose kar sakte ho.

**Example se samjho:** Named export exact symbol name expose karta hai; default import ka naam consumer choose kar sakta hai. Public module API convention consistent rakho.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q234

**When is dynamic import appropriate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When a module should load on demand or based on a runtime expression. It returns a promise for a module namespace; failures must be handled.

**Why it matters / practical detail:** Dynamic import returns a promise and can load a rarely used feature on demand. Handle load errors, and avoid treating arbitrary user-controlled specifiers as trusted code locations.

**Hinglish:** import() asynchronous module loading karta hai. Optional feature, route ya expensive module ko user demand par load karna initial bundle reduce karta hai.

**Example se samjho:** Dynamic import lazy feature load karne mein useful hai. Loading errors handle karo aur untrusted user path se code load blindly mat karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q235

**What happens when ESM modules form a cycle?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Modules are linked before evaluation, allowing live references. Reading a dependency's lexical binding before initialization can throw; restructure cycles when initialization order matters.

**Why it matters / practical detail:** Cyclic imports may work if modules read live bindings only after the exporter initializes them; a premature read can trigger a TDZ error. Extract shared dependencies when initialization order becomes fragile.

**Hinglish:** ESM cycles allowed hain via live bindings, lekin initialization se pehle dependent binding access TDZ error de sakta hai. Cycle simplify karo.

**Example se samjho:** Circular import live binding ki wajah se valid ho sakti hai, par initialization se pehle access TDZ fail kar sakta hai. Shared dependency separate module mein rakhna safer hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q236

**How does top-level await affect dependents?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A dependent module's evaluation waits for required asynchronous dependency initialization. Cyclic asynchronous dependencies can complicate startup and may deadlock or fail.

**Why it matters / practical detail:** A module awaiting initialization delays evaluation of modules depending on its completion. A long or failing initialization can therefore block an entire dependency chain; keep top-level work intentional.

**Hinglish:** Top-level await async module evaluation banata hai; dependent modules ko completion tak wait karna pad sakta hai. Startup chain aur cycles watch karo.

**Example se samjho:** Top-level await dependent module evaluation ko delay kar sakta hai. Slow/failing initialization chain block karegi, isliye deliberate use karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q237

**What does import.meta.url represent?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A host-provided URL identifying the module in common environments. It can help resolve module-relative resources without assuming the process working directory.

**Why it matters / practical detail:** Import.meta.url identifies the current module resource and can be used with URL to resolve sibling assets relative to that module. It differs from a working-directory-relative path.

**Hinglish:** import.meta.url current module ka host-provided URL hai. Relative resource lookup mein new URL(path,import.meta.url) useful hai.

**Example se samjho:** import.meta.url current module ka location deta hai, relative sibling asset resolve karne mein useful. Current working directory se path resolve karna alag hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q238

**What is a bare module specifier?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A specifier like a package name rather than a relative path or URL. Browsers usually require import-map resolution; Node and bundlers have their own resolution systems.

**Why it matters / practical detail:** A bare module specifier such as a package name requires host or tooling resolution. Native browser code needs a suitable import map or bundled resolution instead of assuming Node package lookup.

**Hinglish:** Bare specifier package-style name hai jaise 'react', relative URL nahi. Node resolver, bundler ya browser import map isko resolve karta hai.

**Example se samjho:** Package naam bare specifier hai. Native browser Node jaisa node_modules lookup automatically nahi karta; import map ya bundler use karna padega.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q239

**Why is CommonJS require not identical to import?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Require is generally a synchronous runtime loader returning exports; static ESM imports are linked and expose live bindings. Interoperability depends on host and module format.

**Why it matters / practical detail:** CommonJS loads through its require mechanism and exposes module.exports, while ECMAScript modules define a static linking model with live exports. Interoperability wrappers and async module initialization can differ by runtime.

**Hinglish:** CommonJS require historical synchronous module loader hai; ESM static imports, live bindings aur async graph rules use karta hai. Interop host-specific hai.

**Example se samjho:** CJS require/module.exports aur ESM static bindings alag model hain. Interop runtime-specific ho sakta hai, especially async initialization.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q240

**What do package.json type and .mjs influence in Node?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They affect how Node interprets JavaScript files as ESM or CommonJS. Explicit .mjs is ESM, .cjs is CommonJS, and .js interpretation depends on package context and current Node rules.

**Why it matters / practical detail:** A .mjs file explicitly identifies an ES module, while the type field determines interpretation of appropriate .js files. Keep package and extension rules consistent to avoid syntax and import errors.

**Hinglish:** Node .mjs ko ESM aur .cjs ko CommonJS treat karta hai; .js interpretation package type aur supported detection rules par depend kar sakti hai.

**Example se samjho:** Node mein .mjs ESM signal hai aur package type relevant .js files decide karta hai. Extension aur package config mismatch avoid karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q241

**What is package exports used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It defines supported public package entry points and can provide condition-specific mappings. Consumers should avoid undeclared internal paths.

**Why it matters / practical detail:** Package exports can define the public entry points and conditions for different consumers, preventing reliance on arbitrary internal file paths. Changing an exported API may affect consumers even if internal files remain.

**Hinglish:** Package exports allowed entry points/subpaths aur conditional targets declare karta hai. Internal paths unintentionally public expose hone se rokte hain.

**Example se samjho:** exports public import entry points define karta hai. Internal file path import stable public API nahi, package updates mein break ho sakta hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q242

**What is tree shaking meant to eliminate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Build-time analysis removes unused parts of modules when safe. Dynamic patterns and side effects can limit removal.

**Why it matters / practical detail:** Tree shaking relies on analyzable imports and side-effect information to remove unused code. A module imported for initialization might need to stay even if no exported binding is referenced.

**Hinglish:** Tree shaking statically unused export code remove karne ka build optimization hai; dynamic references aur side effects elimination limit kar sakte hain.

**Example se samjho:** Tree shaking unused exports remove karti hai, par side effect initialization module ko preserve karna zaroori ho sakta hai. Static analysis-friendly code rakho.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q243

**Why must sideEffects metadata be accurate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Bundlers may remove modules treated as side-effect free. Incorrect metadata can accidentally drop style imports, global registrations or polyfills.

**Why it matters / practical detail:** Incorrectly marking a package side-effect-free can cause a bundler to drop registration code or stylesheet imports that are necessary at runtime. Test production builds, not only dev mode.

**Hinglish:** sideEffects false galat mark karoge toh bundler needed import initialization/CSS hata sakta hai. Metadata only accurate side-effect-free modules ke liye rakho.

**Example se samjho:** sideEffects false galat lagaoge toh stylesheet ya registration import drop ho sakta hai. Sirf dev nahi, production bundle test karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q244

**What is code splitting?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Producing separate bundles or chunks that can load when required. It reduces initial transfer but adds loading boundaries and possible network waterfalls.

**Why it matters / practical detail:** Code splitting separates chunks so an initial page can avoid loading features it does not need. Excessively granular chunks can add requests and overhead, so measure real loading performance.

**Hinglish:** Code splitting bundle ko chunks mein todta hai, route/feature demand par load hota hai. Too many small chunks network overhead badha sakte hain.

**Example se samjho:** Code split se initial load kam ho sakta hai, par bahut chhote chunks extra requests badhate hain. Actual load performance measure karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q245

**What does transpilation solve that polyfills do not?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Transpilation rewrites source syntax for target engines. Polyfills supply missing runtime features; transformed syntax alone cannot implement every absent API.

**Why it matters / practical detail:** Transpilation rewrites unsupported syntax, whereas polyfills supply missing runtime APIs. A syntax transform alone cannot create an absent browser capability.

**Hinglish:** Transpilation unsupported syntax ko compatible code mein transform karta hai. Polyfill missing runtime method provide karta hai; dono different problems solve karte hain.

**Example se samjho:** Transpilation syntax compatible banata hai, polyfill missing API provide karta hai. Syntax rewrite se absent host API automatically nahi milti.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q246

**What are source maps used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They map transformed code locations back to original sources for debugging. Publishing them can expose original source, so choose an appropriate error-reporting and deployment policy.

**Why it matters / practical detail:** Source maps connect generated bundle positions to original source lines, making production error traces easier to diagnose. Control their publication when source code is not intended to be exposed.

**Hinglish:** Source maps transformed/minified stack line ko original source location se map karte hain. Production mein exposure aur privacy policy consider karo.

**Example se samjho:** Source map minified stack trace ko original source line se map karta hai. Private source expose nahi karna toh production publishing controls deliberate rakho.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q247

**How do npm install and npm ci differ for reproducibility?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Npm ci expects a synchronized lockfile and installs the locked dependency tree for clean environments. Npm install may update dependency selections or lockfile metadata.

**Why it matters / practical detail:** Npm ci installs from the lockfile and fails on a dependency manifest mismatch rather than rewriting resolution. This makes it preferable for deterministic CI installations.

**Hinglish:** npm ci existing lockfile ke exact dependency graph install karta hai aur mismatch fail karta hai. npm install lockfile update kar sakta hai.

**Example se samjho:** npm ci lockfile follow karta hai aur package mismatch par fail hota hai. CI repeatability ke liye useful, dependency update ke liye npm install ka workflow alag hai.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q248

**Why should you audit distinct dependency environments?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Development, CI, browser bundles and server runtime can have different reachable dependency sets. Review actual exposure and update vulnerable packages without blindly applying breaking automatic fixes.

**Why it matters / practical detail:** Development tooling and deployed runtime dependencies may have different risk surfaces and lockfile sets. An audit of one environment does not automatically cover the other.

**Hinglish:** Build-time dependencies aur production runtime dependencies ki risk surface alag hai. CI scripts, deployment artifact aur dependency usage separately audit karo.

**Example se samjho:** Dev tools aur production runtime packages ki risk surface alag ho sakti hai. Sirf ek environment audit karna poora dependency security check nahi.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q249

**What is dependency confusion in package resolution?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A package manager may select a malicious public package with a name meant for a private registry. Use scoped names, configured registries and explicit trust controls.

**Why it matters / practical detail:** When a private package name also exists in a public registry, misconfigured resolution may select the public package. Use scoped names and trusted registry configuration for private dependencies.

**Hinglish:** Dependency confusion wrong registry se same package name install kara sakti hai. Scoped private packages aur trusted registry configuration maintain karo.

**Example se samjho:** Private package ka same naam public registry mein ho toh wrong registry se malicious package resolve ho sakta hai. Scope aur registry config verify karo.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)
