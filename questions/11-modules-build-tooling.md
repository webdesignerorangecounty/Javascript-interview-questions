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

Explicit import/export bindings, module scope and strict semantics. The host handles module loading and resolution according to its environment.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q233

**What distinguishes a named export from a default export?**

Level: Intermediate

<details><summary>Interview answer</summary>

Named exports use exported identifiers selected by importers; a default export uses the default export name and permits arbitrary local naming in imports.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q234

**When is dynamic import appropriate?**

Level: Intermediate

<details><summary>Interview answer</summary>

When a module should load on demand or based on a runtime expression. It returns a promise for a module namespace; failures must be handled.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q235

**What happens when ESM modules form a cycle?**

Level: Intermediate

<details><summary>Interview answer</summary>

Modules are linked before evaluation, allowing live references. Reading a dependency's lexical binding before initialization can throw; restructure cycles when initialization order matters.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q236

**How does top-level await affect dependents?**

Level: Advanced

<details><summary>Interview answer</summary>

A dependent module's evaluation waits for required asynchronous dependency initialization. Cyclic asynchronous dependencies can complicate startup and may deadlock or fail.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q237

**What does import.meta.url represent?**

Level: Intermediate

<details><summary>Interview answer</summary>

A host-provided URL identifying the module in common environments. It can help resolve module-relative resources without assuming the process working directory.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q238

**What is a bare module specifier?**

Level: Intermediate

<details><summary>Interview answer</summary>

A specifier like a package name rather than a relative path or URL. Browsers usually require import-map resolution; Node and bundlers have their own resolution systems.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q239

**Why is CommonJS require not identical to import?**

Level: Intermediate

<details><summary>Interview answer</summary>

Require is generally a synchronous runtime loader returning exports; static ESM imports are linked and expose live bindings. Interoperability depends on host and module format.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q240

**What do package.json type and .mjs influence in Node?**

Level: Intermediate

<details><summary>Interview answer</summary>

They affect how Node interprets JavaScript files as ESM or CommonJS. Explicit .mjs is ESM, .cjs is CommonJS, and .js interpretation depends on package context and current Node rules.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q241

**What is package exports used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

It defines supported public package entry points and can provide condition-specific mappings. Consumers should avoid undeclared internal paths.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q242

**What is tree shaking meant to eliminate?**

Level: Intermediate

<details><summary>Interview answer</summary>

Build-time analysis removes unused parts of modules when safe. Dynamic patterns and side effects can limit removal.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q243

**Why must sideEffects metadata be accurate?**

Level: Intermediate

<details><summary>Interview answer</summary>

Bundlers may remove modules treated as side-effect free. Incorrect metadata can accidentally drop style imports, global registrations or polyfills.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q244

**What is code splitting?**

Level: Intermediate

<details><summary>Interview answer</summary>

Producing separate bundles or chunks that can load when required. It reduces initial transfer but adds loading boundaries and possible network waterfalls.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q245

**What does transpilation solve that polyfills do not?**

Level: Intermediate

<details><summary>Interview answer</summary>

Transpilation rewrites source syntax for target engines. Polyfills supply missing runtime features; transformed syntax alone cannot implement every absent API.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q246

**What are source maps used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

They map transformed code locations back to original sources for debugging. Publishing them can expose original source, so choose an appropriate error-reporting and deployment policy.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q247

**How do npm install and npm ci differ for reproducibility?**

Level: Intermediate

<details><summary>Interview answer</summary>

Npm ci expects a synchronized lockfile and installs the locked dependency tree for clean environments. Npm install may update dependency selections or lockfile metadata.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q248

**Why should you audit distinct dependency environments?**

Level: Advanced

<details><summary>Interview answer</summary>

Development, CI, browser bundles and server runtime can have different reachable dependency sets. Review actual exposure and update vulnerable packages without blindly applying breaking automatic fixes.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)

---

## Q249

**What is dependency confusion in package resolution?**

Level: Advanced

<details><summary>Interview answer</summary>

A package manager may select a malicious public package with a name meant for a private registry. Use scoped names, configured registries and explicit trust controls.

</details>

[Back to chapter](#modules-build-tooling) · [All topics](../README.md#interview-theory)
