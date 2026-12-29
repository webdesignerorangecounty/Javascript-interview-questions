# Network Browser Storage

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q309 · What does fetch return?](#q309)
- [Q310 · Does fetch reject for a 404 or 500?](#q310)
- [Q311 · Why can't a Response body simply be parsed twice?](#q311)
- [Q312 · When is Response.clone useful?](#q312)
- [Q313 · How can URLSearchParams help query strings?](#q313)
- [Q314 · What does URL constructor resolve?](#q314)
- [Q315 · What is FormData designed to represent?](#q315)
- [Q316 · What is the difference between Blob and File?](#q316)
- [Q317 · How can object URLs cause memory retention?](#q317)
- [Q318 · What does localStorage provide?](#q318)
- [Q319 · What distinguishes sessionStorage?](#q319)
- [Q320 · What kind of browser data suits IndexedDB?](#q320)
- [Q321 · Why can awaiting unrelated work inside an IndexedDB transaction be unsafe?](#q321)
- [Q322 · What does a storage event communicate?](#q322)
- [Q323 · What is BroadcastChannel used for?](#q323)
- [Q324 · How does postMessage cross origin boundaries safely?](#q324)
- [Q325 · What does a Service Worker do?](#q325)
- [Q326 · How should a new service worker version update cached assets?](#q326)
- [Q327 · How does Cache Storage differ from HTTP cache?](#q327)
- [Q328 · What is stale-while-revalidate in application caching?](#q328)
- [Q329 · How does a browser's History API avoid a full page reload?](#q329)
- [Q330 · What is WebSocket useful for?](#q330)
- [Q331 · When is EventSource simpler than WebSocket?](#q331)
- [Q332 · What is a ReadableStream useful for?](#q332)
- [Q333 · Why do streaming byte chunks need TextDecoder streaming mode?](#q333)
- [Q334 · What is fetch credential behavior designed to control?](#q334)

## Q309

**What does fetch return?**

Level: Beginner

<details><summary>Interview answer</summary>

A promise for a Response, usually once response headers become available. Reading the body requires another asynchronous operation.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q310

**Does fetch reject for a 404 or 500?**

Level: Intermediate

<details><summary>Interview answer</summary>

Usually not merely because of HTTP status. Inspect response.ok or status; fetch rejects for failures such as network errors or an abort.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q311

**Why can't a Response body simply be parsed twice?**

Level: Intermediate

<details><summary>Interview answer</summary>

The body stream is consumed by reading unless cloned or buffered before subsequent reads. Plan a single decoding path to avoid wasted memory.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q312

**When is Response.clone useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

It tees a response body for two independent consumers, such as cache and application processing. Uneven consumers may increase buffering, so avoid indiscriminate cloning of huge responses.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q313

**How can URLSearchParams help query strings?**

Level: Intermediate

<details><summary>Interview answer</summary>

It provides query parameter construction and encoding with repeated-key support. Use append/getAll for multiple values rather than assuming keys are unique.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q314

**What does URL constructor resolve?**

Level: Intermediate

<details><summary>Interview answer</summary>

It parses an absolute URL or resolves a relative reference against an explicit base. Validation of protocols and destination is still required.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q315

**What is FormData designed to represent?**

Level: Intermediate

<details><summary>Interview answer</summary>

A collection of form fields including binary Blob/File values. When passing it to fetch, allow the browser to set the corresponding multipart boundary.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q316

**What is the difference between Blob and File?**

Level: Intermediate

<details><summary>Interview answer</summary>

Blob represents immutable binary data with size/type. File extends Blob with file-related metadata such as name; do not trust the supplied filename/type for server validation.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q317

**How can object URLs cause memory retention?**

Level: Intermediate

<details><summary>Interview answer</summary>

URL.createObjectURL makes a reference that can keep a Blob alive. Revoke it once consumers no longer need it.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q318

**What does localStorage provide?**

Level: Intermediate

<details><summary>Interview answer</summary>

Synchronous origin-scoped string storage persisted across sessions subject to browser policies. Avoid large data, secrets and treating it as trusted input.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q319

**What distinguishes sessionStorage?**

Level: Intermediate

<details><summary>Interview answer</summary>

It is scoped to an origin within a top-level browsing context, persisting through reloads but generally ending with that page session.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q320

**What kind of browser data suits IndexedDB?**

Level: Intermediate

<details><summary>Interview answer</summary>

Larger structured datasets and asynchronous indexed transactions. Handle schema upgrades, transaction lifetimes, quota and failures rather than treating it as unlimited storage.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q321

**Why can awaiting unrelated work inside an IndexedDB transaction be unsafe?**

Level: Advanced

<details><summary>Interview answer</summary>

The transaction can become inactive or commit when it has no pending operations. Structure database requests within the appropriate transaction lifecycle.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q322

**What does a storage event communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

Other documents sharing a relevant storage area can receive updates when storage changes. Typically the writing document does not receive its own event.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q323

**What is BroadcastChannel used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

Same-origin browsing contexts can exchange messages through a named channel. Close unused channels; don't use channel names as authentication secrets.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q324

**How does postMessage cross origin boundaries safely?**

Level: Intermediate

<details><summary>Interview answer</summary>

The sender constrains targetOrigin, and the recipient validates origin/source and message schema. Wildcard destinations should not carry sensitive data.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q325

**What does a Service Worker do?**

Level: Intermediate

<details><summary>Interview answer</summary>

It can intercept applicable network requests within its scope and support background event handling and caches. It has its own lifecycle and no direct DOM access.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q326

**How should a new service worker version update cached assets?**

Level: Advanced

<details><summary>Interview answer</summary>

Use versioned cache names, precache an intentional manifest, clean obsolete caches on activation and avoid serving incompatible old/new assets. Account for waiting clients.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q327

**How does Cache Storage differ from HTTP cache?**

Level: Intermediate

<details><summary>Interview answer</summary>

Cache Storage allows programmatic request/response entries managed by scripts or service workers. HTTP cache obeys networking and response-header policies, independent of manual cache code.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q328

**What is stale-while-revalidate in application caching?**

Level: Advanced

<details><summary>Interview answer</summary>

Serve a cached result promptly while updating it for future use. Never apply this blindly to personalized private or rapidly changing data.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q329

**How does a browser's History API avoid a full page reload?**

Level: Intermediate

<details><summary>Interview answer</summary>

PushState and replaceState modify same-origin history entries without navigating the document. Handle popstate to restore route state.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q330

**What is WebSocket useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

A persistent bidirectional message connection after a protocol handshake. Design reconnect, message validation, authentication and backpressure handling.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q331

**When is EventSource simpler than WebSocket?**

Level: Intermediate

<details><summary>Interview answer</summary>

Server-sent events provide a one-way server-to-client stream with automatic reconnection mechanisms. Use a separate request path for client commands.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q332

**What is a ReadableStream useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

Process data in chunks as it arrives instead of buffering the entire content. Coordinate consumption with cancellation, errors and backpressure.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q333

**Why do streaming byte chunks need TextDecoder streaming mode?**

Level: Intermediate

<details><summary>Interview answer</summary>

A multibyte character can be split across chunks. Decode with stream:true between chunks and flush at completion to avoid corruption.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q334

**What is fetch credential behavior designed to control?**

Level: Advanced

<details><summary>Interview answer</summary>

The credentials option controls whether credentials accompany relevant fetches and whether credential-related response handling applies. Cross-origin requests also depend on CORS and cookie policies.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)
