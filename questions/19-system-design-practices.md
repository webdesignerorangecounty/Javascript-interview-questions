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

Explicit events and transition rules make behavior inspectable and testable, avoiding combinations of unrelated flags that represent impossible states.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q393

**When should a module expose a small public interface?**

Level: Intermediate

<details><summary>Interview answer</summary>

When internal representation may evolve or multiple consumers need a stable contract. Keep private implementation details behind exported functions or objects.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q394

**How can a pure reducer simplify application state updates?**

Level: Intermediate

<details><summary>Interview answer</summary>

It maps previous state and action to a new state without network calls or mutations. Side effects belong in separate orchestration so transitions are reproducible.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q395

**What is optimistic UI and its chief risk?**

Level: Intermediate

<details><summary>Interview answer</summary>

Display a predicted success before server confirmation to improve feedback. Reconcile using server results and design rollback/conflict behavior on failure.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q396

**Why need idempotency for retries of payment-like actions?**

Level: Intermediate

<details><summary>Interview answer</summary>

Retries may duplicate an operation if a response was lost after server success. A server-recognized idempotency key and durable outcome record protect against repetition.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q397

**What is eventual consistency in a distributed UI?**

Level: Advanced

<details><summary>Interview answer</summary>

Different replicas or views may temporarily disagree before updates converge. Communicate pending states, handle revisions and don't assume read-your-write without a guarantee.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q398

**Why use immutable update patterns for shared state?**

Level: Intermediate

<details><summary>Interview answer</summary>

They make change boundaries easier to observe and avoid accidental mutations across consumers. Structural sharing can retain unchanged subobjects efficiently.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q399

**How should feature flags be treated?**

Level: Intermediate

<details><summary>Interview answer</summary>

They permit conditional rollout and rollback, but flags need ownership, cleanup, privacy rules and failure defaults. Client flags aren't access-control enforcement.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q400

**What is progressive enhancement?**

Level: Intermediate

<details><summary>Interview answer</summary>

Start from essential functionality and layer improvements when browser capabilities support them. Test fallbacks instead of assuming all visitors have newest APIs.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q401

**Why should an API have pagination and bounded page sizes?**

Level: Intermediate

<details><summary>Interview answer</summary>

Unbounded responses amplify transfer, memory and processing costs. Use a deterministic sorting strategy and choose cursor or offset semantics based on expected changes.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q402

**How can a client avoid inconsistent pagination during new writes?**

Level: Advanced

<details><summary>Interview answer</summary>

Cursor pagination with a stable ordering key often avoids shifting offset windows. Snapshot/version semantics may be needed if exact repeatability matters.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q403

**What makes a useful error response contract?**

Level: Intermediate

<details><summary>Interview answer</summary>

Use consistent categorization and actionable fields, avoid leaking internal stack traces, and preserve context for safe retry or correction.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q404

**Why use correlation identifiers?**

Level: Intermediate

<details><summary>Interview answer</summary>

They connect related logs throughout an operation, making distributed diagnosis easier. Avoid placing secrets or unnecessary personal details into those identifiers.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q405

**What does graceful degradation look like for unavailable APIs?**

Level: Intermediate

<details><summary>Interview answer</summary>

Preserve essential navigation and input, report an understandable failure, and provide a retry/fallback when safe. Don't silently display stale data as fresh.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q406

**Why separate browser/server API contracts from implementation?**

Level: Advanced

<details><summary>Interview answer</summary>

A stable contract allows independent tests and changes while maintaining compatibility. Use versioning and deprecation policies when breaking existing consumers.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q407

**How should an app treat unsaved form input during navigation?**

Level: Intermediate

<details><summary>Interview answer</summary>

Warn when meaningful edits may be lost, persist drafts locally only when appropriate, and avoid storing sensitive fields without explicit reason. Restore only the correct user's data.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q408

**How do locale and timezone affect end-user validation?**

Level: Intermediate

<details><summary>Interview answer</summary>

Input formats, calendar conventions and comparison semantics vary. Parse explicit representations, handle display separately and avoid enforcing English-only assumptions.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q409

**Why are race conditions possible without multiple JavaScript threads?**

Level: Advanced

<details><summary>Interview answer</summary>

Two asynchronous operations can both read old state, complete in different orders and commit conflicting updates. Use versioning, serialization or transactional boundaries as appropriate.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q410

**Why separate authentication from authorization?**

Level: Intermediate

<details><summary>Interview answer</summary>

Authentication identifies the principal; authorization verifies allowed actions/resources. A verified login alone must not grant access to another user's records.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)

---

## Q411

**How would you design a cross-tab single-writer coordination mechanism?**

Level: Advanced

<details><summary>Interview answer</summary>

Use a suitable host primitive such as Web Locks when supported or a server-side authoritative lock for shared data. Define ownership, timeout and recovery; localStorage flags alone are racy.

</details>

[Back to chapter](#system-design-practices) · [All topics](../README.md#interview-theory)
