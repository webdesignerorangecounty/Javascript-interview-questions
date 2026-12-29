# System Design Practices

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q392 · Why make state transitions explicit in complex UI code?](#q392)
- [Q393 · When should a module expose a small public interface?](#q393)
- [Q394 · How can a pure reducer simplify application state updates?](#q394)
- [Q395 · What is optimistic UI and its chief risk?](#q395)
- [Q396 · Why need idempotency for retries of payment-like actions?](#q396)
- [Q397 · What is eventual consistency in a distributed UI?](#q397)
- [Q398 · Why use immutable update patterns for shared state?](#q398)
- [Q399 · How should feature flags be treated?](#q399)
- [Q400 · What is progressive enhancement?](#q400)
- [Q401 · Why should an API have pagination and bounded page sizes?](#q401)
- [Q402 · How can a client avoid inconsistent pagination during new writes?](#q402)
- [Q403 · What makes a useful error response contract?](#q403)
- [Q404 · Why use correlation identifiers?](#q404)
- [Q405 · What does graceful degradation look like for unavailable APIs?](#q405)
- [Q406 · Why separate browser/server API contracts from implementation?](#q406)
- [Q407 · How should an app treat unsaved form input during navigation?](#q407)
- [Q408 · How do locale and timezone affect end-user validation?](#q408)
- [Q409 · Why are race conditions possible without multiple JavaScript threads?](#q409)
- [Q410 · Why separate authentication from authorization?](#q410)
- [Q411 · How would you design a cross-tab single-writer coordination mechanism?](#q411)

## Q392

**Why make state transitions explicit in complex UI code?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Explicit events and transition rules make behavior inspectable and testable, avoiding combinations of unrelated flags that represent impossible states.

**Why it matters / practical detail:** Explicit transitions distinguish pending, success, error and cancelled states. Loosely related booleans can accidentally represent contradictory UI states.

**Hinglish:** Explicit states/events impossible combinations reduce karte hain aur transition tests easy banate hain. Loading/success/error/canceled flows clear rakho.

**Example se samjho:** Pending/success/error/cancelled states explicit rakho. Multiple loose booleans contradictory state represent kar sakte hain.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q393

**When should a module expose a small public interface?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When internal representation may evolve or multiple consumers need a stable contract. Keep private implementation details behind exported functions or objects.

**Why it matters / practical detail:** A small interface reduces the implementation details other modules depend on. Consumers can keep functioning when an internal cache or repository implementation changes.

**Hinglish:** Small public API consumers ko internals se decouple karta hai. Implementation refactor karna easy aur unintended usage surface kam hota hai.

**Example se samjho:** Small public interface se internal dependency kam hoti hai. Repository/cache change karne par consumer contract stable reh sakta hai.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q394

**How can a pure reducer simplify application state updates?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It maps previous state and action to a new state without network calls or mutations. Side effects belong in separate orchestration so transitions are reproducible.

**Why it matters / practical detail:** A pure reducer maps previous state and an action to next state, simplifying replay and test fixtures. Side effects belong in a separately coordinated layer.

**Hinglish:** Pure reducer previous state aur action se next state produce karta hai without external side effects. Transition tests deterministic ho sakte hain.

**Example se samjho:** Pure reducer previous state+action se new state deta hai, replay/test easy. Side effects alag orchestration layer mein rakho.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q395

**What is optimistic UI and its chief risk?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Display a predicted success before server confirmation to improve feedback. Reconcile using server results and design rollback/conflict behavior on failure.

**Why it matters / practical detail:** Optimistic UI displays an anticipated update before server confirmation. It needs rollback or reconciliation if the server rejects the change or returns a different value.

**Hinglish:** Optimistic UI server confirmation se pehle result show karti hai, faster feel. Failure/conflict par correct rollback or reconciliation required.

**Example se samjho:** Optimistic update server confirm hone se pehle UI change karta hai. Reject ya different response par rollback/reconcile policy zaroori hai.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q396

**Why need idempotency for retries of payment-like actions?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Retries may duplicate an operation if a response was lost after server success. A server-recognized idempotency key and durable outcome record protect against repetition.

**Why it matters / practical detail:** A retry after an ambiguous timeout may duplicate an operation that already succeeded. An idempotency key associates retries with the same logical operation rather than executing it twice.

**Hinglish:** Retryable action ke idempotency key se same logical request repeat hone par duplicate charge/order avoid ho sakta hai. Server atomicity enforce kare.

**Example se samjho:** Timeout ke baad pehla operation success ho chuka ho sakta hai. Idempotency key same logical request ki duplicate execution se bachati hai.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q397

**What is eventual consistency in a distributed UI?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Different replicas or views may temporarily disagree before updates converge. Communicate pending states, handle revisions and don't assume read-your-write without a guarantee.

**Why it matters / practical detail:** A successful write may not immediately appear in every cached or replicated read. Show pending confirmation and refresh deliberately rather than claiming global synchronization prematurely.

**Hinglish:** Distributed components ka state immediately same nahi ho sakta, eventually converge hota hai. UI pending/stale indicator aur reconciliation design kare.

**Example se samjho:** Write success ke baad har cache/replica mein immediately data visible nahi. UI final global confirmation prematurely claim na kare, refresh/reconcile kare.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q398

**Why use immutable update patterns for shared state?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They make change boundaries easier to observe and avoid accidental mutations across consumers. Structural sharing can retain unchanged subobjects efficiently.

**Why it matters / practical detail:** Immutable updates let observers notice replacement references and retain historical snapshots. Copy changed branches deliberately rather than mutating shared nested values.

**Hinglish:** Immutable updates old state reference preserve karte hain aur change detection predictable hoti hai. Nested mutation accidentally shared history change kar sakti hai.

**Example se samjho:** Immutable update changed reference aur history preserve karne mein useful. Sirf affected branch copy karo, shared nested state mutate mat karo.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q399

**How should feature flags be treated?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They permit conditional rollout and rollback, but flags need ownership, cleanup, privacy rules and failure defaults. Client flags aren't access-control enforcement.

**Why it matters / practical detail:** Flags need an owner, default, rollout policy and removal date; otherwise combinations accumulate and become difficult to test. A flag is not an authorization control.

**Hinglish:** Feature flags temporary controlled rollout tools hain; defaults, testing, ownership aur expiry define karo. Authorization flag client-only trust mat karo.

**Example se samjho:** Feature flag ke owner/default/rollout/removal define karo. Flag combinations test karne padte hain; security authorization ke liye flag mat use karo.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q400

**What is progressive enhancement?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Start from essential functionality and layer improvements when browser capabilities support them. Test fallbacks instead of assuming all visitors have newest APIs.

**Why it matters / practical detail:** Start with a working baseline and layer richer features when supported, such as normal navigation before optional client enhancements. Missing capabilities should not make core content unusable.

**Hinglish:** Progressive enhancement basic workflow broadly accessible rakhta hai, new API support milne par experience enhance karta hai. Fallback test karna zaroori hai.

**Example se samjho:** Pehle baseline working rakho, supported browsers mein enhancement add karo. New API absent ho toh core functionality unusable nahi honi chahiye.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q401

**Why should an API have pagination and bounded page sizes?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Unbounded responses amplify transfer, memory and processing costs. Use a deterministic sorting strategy and choose cursor or offset semantics based on expected changes.

**Why it matters / practical detail:** Pagination bounds response size, memory and processing costs for a large collection. Validate page parameters and enforce maximum sizes server-side.

**Hinglish:** Bounded page size bandwidth, memory aur processing protect karta hai. Stable ordering aur cursor/offset contract user navigation predictable banate hain.

**Example se samjho:** Pagination large dataset ka response size aur processing bound rakhti hai. Client page size ke saath server-side maximum enforce karo.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q402

**How can a client avoid inconsistent pagination during new writes?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Cursor pagination with a stable ordering key often avoids shifting offset windows. Snapshot/version semantics may be needed if exact repeatability matters.

**Why it matters / practical detail:** Offset pages may skip or duplicate records when earlier rows are inserted. A cursor with stable sort key and tie-breaker offers better continuity; define snapshot behavior when consistency matters.

**Hinglish:** Changing data mein offset pagination duplicate/missing items de sakti hai. Stable ordering cursor aur optional snapshot version consistency improve karte hain.

**Example se samjho:** New row insert hone par offset pagination duplicate/skip kar sakti hai. Stable sort cursor aur tie-breaker use karo, strict consistency chahiye toh snapshot policy define karo.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q403

**What makes a useful error response contract?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Use consistent categorization and actionable fields, avoid leaking internal stack traces, and preserve context for safe retry or correction.

**Why it matters / practical detail:** A useful error response has a stable machine-readable code, human-safe message and relevant field or request context without sensitive internal data. Recovery must not rely on parsing arbitrary prose.

**Hinglish:** Error contract stable code, clear user action aur safe context deta hai. Raw stack traces/private details expose nahi hone chahiye.

**Example se samjho:** Error contract mein stable code, safe message aur relevant field/request context do. Recovery decision human text parse karke mat lo.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q404

**Why use correlation identifiers?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They connect related logs throughout an operation, making distributed diagnosis easier. Avoid placing secrets or unnecessary personal details into those identifiers.

**Why it matters / practical detail:** A correlation identifier connects client, server and downstream logs for one request without exposing credential values. Propagate it consistently and keep it free of private input.

**Hinglish:** Correlation ID related operations ke logs connect karta hai, debugging distributed calls easy hota hai. ID mein unnecessary personal data ya secrets mat embed karo.

**Example se samjho:** Correlation ID client/server logs mein same request trace karne deta hai. Credential ya private data identifier mein include na karo.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q405

**What does graceful degradation look like for unavailable APIs?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Preserve essential navigation and input, report an understandable failure, and provide a retry/fallback when safe. Don't silently display stale data as fresh.

**Why it matters / practical detail:** If optional clipboard or sharing APIs are unavailable, offer manual copy or download and explain the limitation. Avoid throwing an unhandled error for an optional enhancement.

**Hinglish:** Unavailable dependency par essential UI/input preserve karo, clear retry/fallback do. Stale data ko fresh bolkar show mat karo.

**Example se samjho:** Clipboard/share API missing ho toh manual copy/download fallback do. Optional enhancement fail hone par core workflow block nahi hona chahiye.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q406

**Why separate browser/server API contracts from implementation?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A stable contract allows independent tests and changes while maintaining compatibility. Use versioning and deprecation policies when breaking existing consumers.

**Why it matters / practical detail:** A stable contract defines expected input, output, errors and versioning separately from how the service computes results. It permits testing clients and replacing implementations without unrelated UI changes.

**Hinglish:** Contract stable hone se frontend/backend independently change aur test kar sakte hain. Breaking changes version/deprecation rules se manage karo.

**Example se samjho:** API contract input/output/errors/version define karta hai, internal implementation se separate. Server internals change par UI unnecessary break nahi hona chahiye.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q407

**How should an app treat unsaved form input during navigation?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Warn when meaningful edits may be lost, persist drafts locally only when appropriate, and avoid storing sensitive fields without explicit reason. Restore only the correct user's data.

**Why it matters / practical detail:** Warn before navigation with meaningful unsaved changes, preserve drafts where appropriate, and offer explicit discard. Avoid repeatedly prompting for unchanged data.

**Hinglish:** Meaningful unsaved edits lose hone se pehle warn karo. Draft persistence user-specific and privacy-aware rakho; sensitive fields automatically store na karo.

**Example se samjho:** Meaningful unsaved changes par navigation warning ya draft recovery useful hai. Unchanged form par baar-baar prompt mat do, discard explicit rakho.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q408

**How do locale and timezone affect end-user validation?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Input formats, calendar conventions and comparison semantics vary. Parse explicit representations, handle display separately and avoid enforcing English-only assumptions.

**Why it matters / practical detail:** Local time-zone boundaries and numeric separators differ between users. Validate according to the intended business calendar and parse/display conventions.

**Hinglish:** Locale-dependent dates/numbers aur timezone parsing results change karte hain. Storage normalized format mein rakho aur display locale-specific karo.

**Example se samjho:** Local timezone day boundary aur decimal separators locale-specific ho sakte hain. Validation business timezone aur expected input format se decide karo.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q409

**Why are race conditions possible without multiple JavaScript threads?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Two asynchronous operations can both read old state, complete in different orders and commit conflicting updates. Use versioning, serialization or transactional boundaries as appropriate.

**Why it matters / practical detail:** Asynchronous tasks can interleave at await points even though JavaScript execution is single-threaded. Two callbacks may both base updates on a stale snapshot.

**Hinglish:** Async results different order mein finish hoke stale reads commit kar sakte hain, even one JS thread. Version check, queue ya transaction use karo.

**Example se samjho:** Single-threaded JS mein bhi await points par tasks interleave karte hain. Stale snapshot se conflicting updates avoid karne ke liye state coordination chahiye.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q410

**Why separate authentication from authorization?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Authentication identifies the principal; authorization verifies allowed actions/resources. A verified login alone must not grant access to another user's records.

**Why it matters / practical detail:** Authentication establishes identity; authorization decides what that identity can access or change. A logged-in user still requires resource-specific permission checks.

**Hinglish:** Authentication identity verify karta hai; authorization user ko specific data/action ki permission verify karta hai. Logged-in user automatically admin nahi.

**Example se samjho:** Authentication identity verify karta hai; authorization action/resource permission decide karti hai. Logged in hone se har record access allowed nahi.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q411

**How would you design a cross-tab single-writer coordination mechanism?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Use a suitable host primitive such as Web Locks when supported or a server-side authoritative lock for shared data. Define ownership, timeout and recovery; localStorage flags alone are racy.

**Why it matters / practical detail:** Coordinate ownership and safe lease release, and handle crashes rather than assuming all tabs close normally. Use a supported locking primitive and verify browser compatibility.

**Hinglish:** Web Locks supported contexts mein ownership coordinate kar sakta hai; shared server data ke liye authoritative system lock useful hai. localStorage flag alone race-safe nahi.

**Example se samjho:** Single writer tab coordination mein crash/lease expiry handle karo. Supported locking primitive use karo, close event par alone depend mat karo.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)
