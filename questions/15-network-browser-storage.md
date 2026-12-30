# Network Browser Storage

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

### Quick comparison cheat sheet

| Storage | Capacity | Lifetime | Sent on HTTP Requests? |
|---|---|---|---|
| `localStorage` | ~5–10 MB | Persists across restarts | No |
| `sessionStorage` | ~5 MB | Current tab session | No |
| `Cookie` | ~4 KB | `Expires` / `Max-Age` | Yes (matching domain/path) |
| `IndexedDB` | Large (GBs) | Persistent | No |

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

**English:** A promise for a Response, usually once response headers become available. Reading the body requires another asynchronous operation.

**Why it matters / practical detail:** Fetch resolves to response metadata and a stream body rather than already parsed application data. Inspect status and then consume the body using the expected format.

**Hinglish:** fetch Response ka promise return karta hai; body separately stream/read/parse hoti hai. Request complete and body fully consumed ek hi cheez nahi.

**Example se samjho:** fetch Response object deta hai, parsed JSON directly nahi. Status verify karke appropriate body parser call karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q310

**Does fetch reject for a 404 or 500?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Usually not merely because of HTTP status. Inspect response.ok or status; fetch rejects for failures such as network errors or an abort.

**Why it matters / practical detail:** A 404 is a completed HTTP exchange, so fetch can fulfill even though application-level success failed. Check response.ok or status and handle non-success bodies before treating a result as data.

**Runnable illustration — Response status handling**

```js
const r = new Response('missing', { status: 404 });
return [r.ok, r.status, await r.text()];
```

**Expected JSON:**

```json
[false,404,"missing"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o103)

**Hinglish:** 404/500 HTTP response par fetch usually fulfill karta hai, reject nahi. response.ok/status inspect karo; network/cancellation errors reject kar sakte hain.

**Example se samjho:** HTTP 404/500 par response mil gaya toh fetch necessarily reject nahi. response.ok check karo aur error body success data jaisa use mat karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q311

**Why can't a Response body simply be parsed twice?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The body stream is consumed by reading unless cloned or buffered before subsequent reads. Plan a single decoding path to avoid wasted memory.

**Why it matters / practical detail:** Response bodies are streams consumed by parsing methods; after one consumption they can be disturbed or locked. Cache the parsed result or deliberately clone before consumption when two consumers need it.

**Runnable illustration — Response body consumed**

```js
const r = new Response('ok');
const a = await r.text();
let second;
try {
  await r.text();
  second = false;
} catch {
  second = true;
}
return [a, r.bodyUsed, second];
```

**Expected JSON:**

```json
["ok",true,true]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o104)

**Hinglish:** Response body stream once consume ho jaati hai. Dobara json/text parse karne par already used error; clone before reading ya parsed value reuse karo.

**Example se samjho:** Response body one-time consumable stream hai. JSON parse ke baad dobara read fail ho sakta hai. Parsed data reuse karo ya pehle clone karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q312

**When is Response.clone useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It tees a response body for two independent consumers, such as cache and application processing. Uneven consumers may increase buffering, so avoid indiscriminate cloning of huge responses.

**Why it matters / practical detail:** Cloning can let one consumer inspect a response while another reads it for processing or caching. Avoid unbounded clones for large streams because the slower branch can accumulate buffered data.

**Hinglish:** Response.clone body ko separate readers use karne deta hai, jaise cache aur UI. Large slow branch buffering memory consume kar sakti hai.

**Example se samjho:** Response clone se multiple consumers read kar sakte hain, par large stream mein slow branch buffer memory badha sakti hai. Need ke hisab se clone karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q313

**How can URLSearchParams help query strings?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It provides query parameter construction and encoding with repeated-key support. Use append/getAll for multiple values rather than assuming keys are unique.

**Why it matters / practical detail:** Use append for repeated query keys and set when replacing an existing key's values. URLSearchParams encodes values without manually concatenating separators that might occur in the input.

**Runnable illustration — Repeated query values**

```js
const p = new URLSearchParams('tag=js&tag=web');
p.append('tag', 'api');
return [p.get('tag'), p.getAll('tag')];
```

**Expected JSON:**

```json
["js",["js","web","api"]]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o101)

**Hinglish:** URLSearchParams query parameter names/values encode aur parse karta hai, repeated keys support karta hai. Manual string concatenation se escaping bugs kam hote hain.

**Example se samjho:** Repeated query key chahiye toh append, replace karna ho toh set. Manual '&' concatenate na karo, encoding URLSearchParams handle karta hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q314

**What does URL constructor resolve?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It parses an absolute URL or resolves a relative reference against an explicit base. Validation of protocols and destination is still required.

**Why it matters / practical detail:** Resolving a relative link against an explicit base URL avoids brittle string concatenation and correctly handles path traversal and query components. Validate the resulting protocol and origin when untrusted input is involved.

**Runnable illustration — URL relative resolution**

```js
return new URL('../x', 'https://example.com/a/b/').href;
```

**Expected JSON:**

```json
"https://example.com/a/x"
```

[Trace and bilingual reasoning](../output-prediction/README.md#o100)

**Hinglish:** new URL(relative, base) host URL resolution rules se absolute URL banata hai; invalid input throw ho sakta hai. Trusted origin policy separately verify karo.

**Example se samjho:** URL constructor relative path ko base ke against resolve karta hai. Untrusted link mein final origin/protocol validate karo, concatenation se assumptions mat banao.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q315

**What is FormData designed to represent?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A collection of form fields including binary Blob/File values. When passing it to fetch, allow the browser to set the corresponding multipart boundary.

**Why it matters / practical detail:** FormData supports multipart-like named fields and binary files, including repeated names. Let the browser set the multipart boundary rather than manually overriding the Content-Type incorrectly.

**Hinglish:** FormData form fields aur binary file parts represent karta hai, multipart upload ke liye. Browser-generated Content-Type boundary manually overwrite mat karo.

**Example se samjho:** FormData form fields/files aur repeated names represent karta hai. Multipart boundary browser set karta hai, Content-Type manually galat set mat karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q316

**What is the difference between Blob and File?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Blob represents immutable binary data with size/type. File extends Blob with file-related metadata such as name; do not trust the supplied filename/type for server validation.

**Why it matters / practical detail:** File extends Blob with name and modification metadata, while Blob represents binary content with a type. A generated Blob can be useful for downloading content without pretending it was an original uploaded file.

**Hinglish:** Blob raw binary/text bytes with size/type represent karta hai; File blob ke saath filename aur lastModified metadata add karta hai.

**Example se samjho:** Blob binary data/type hai; File mein name aur modification metadata bhi hoti hai. Download generate karne ke liye Blob sufficient ho sakta hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q317

**How can object URLs cause memory retention?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** URL.createObjectURL makes a reference that can keep a Blob alive. Revoke it once consumers no longer need it.

**Why it matters / practical detail:** An object URL lets a browser reference a Blob through a URL and can keep associated data reachable. Revoke it when the preview or download lifecycle is finished, not while still in use.

**Hinglish:** createObjectURL browser resource ko address assign karta hai. Use ke baad revokeObjectURL karna chahiye, warna backing data longer live reh sakta hai.

**Example se samjho:** Object URL blob ko accessible rakhta hai aur memory retain kar sakta hai. Use complete hone par revoke karo, active preview se pehle nahi.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q318

**What does localStorage provide?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Synchronous origin-scoped string storage persisted across sessions subject to browser policies. Avoid large data, secrets and treating it as trusted input.

**Why it matters / practical detail:** LocalStorage is synchronous, string based and scoped to origin; it can be convenient for small non-sensitive preferences. Large data or frequent writes can block UI and should use a different storage design.

**Hinglish:** localStorage same-origin synchronous string key-value store hai, sessions ke across persist ho sakta hai. Quota/security constraints aur sensitive data risk hai.

**Example se samjho:** LocalStorage small preferences ke liye simple hai par synchronous/string storage hai. Large data aur frequent writes UI slow kar sakte hain.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q319

**What distinguishes sessionStorage?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It is scoped to an origin within a top-level browsing context, persisting through reloads but generally ending with that page session.

**Why it matters / practical detail:** SessionStorage usually belongs to a tab's page session and origin rather than remaining shared indefinitely across tabs. It suits temporary drafts but is not a guaranteed durable database.

**Hinglish:** sessionStorage origin aur top-level browsing context ke hisab se scoped hota hai. Tab reload survive kar sakta hai, normal close par session end.

**Example se samjho:** sessionStorage tab/session scoped hota hai, temporary step data ke liye useful. Long-term cross-session persistence ka guarantee nahi.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q320

**What kind of browser data suits IndexedDB?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Larger structured datasets and asynchronous indexed transactions. Handle schema upgrades, transaction lifetimes, quota and failures rather than treating it as unlimited storage.

**Why it matters / practical detail:** IndexedDB stores structured records asynchronously with keys, indexes and transactions, useful for offline workspaces or larger datasets. Its storage is browser-local and may be cleared or limited by quota.

**Hinglish:** IndexedDB larger structured records, indexes aur transactions ke liye asynchronous store hai. Offline cache aur local datasets use cases hain.

**Example se samjho:** IndexedDB structured offline records asynchronously store karta hai, indexes/transactions support hain. Browser-local hai, server sync ya permanent backup guarantee nahi.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q321

**Why can awaiting unrelated work inside an IndexedDB transaction be unsafe?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The transaction can become inactive or commit when it has no pending operations. Structure database requests within the appropriate transaction lifecycle.

**Why it matters / practical detail:** An IndexedDB transaction may become inactive once its request activity finishes and control returns to the event loop. Keep required operations tied to the transaction rather than awaiting unrelated asynchronous work.

**Hinglish:** IndexedDB transaction unrelated promise await ke beech inactive/auto-commit ho sakti hai. Requests transaction lifetime mein sequence karo, unrelated network await outside rakho.

**Example se samjho:** Transaction unrelated await ke dauran inactive ho sakti hai. Required IDB requests same transaction lifecycle mein schedule karo, external fetch beech mein wait mat karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q322

**What does a storage event communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Other documents sharing a relevant storage area can receive updates when storage changes. Typically the writing document does not receive its own event.

**Why it matters / practical detail:** Storage events notify other relevant documents when a storage value changes; the document that initiated the write does not generally receive that same event. Update local UI directly and listen for external changes separately.

**Hinglish:** storage event doosre compatible browsing context ko storage key/value change notify karta hai. Change karne wali same window par generally event nahi fire.

**Example se samjho:** Storage event dusre documents ko change notify karta hai, writer page ko same event normally nahi milta. Current UI direct update aur cross-tab listener separate rakho.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q323

**What is BroadcastChannel used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Same-origin browsing contexts can exchange messages through a named channel. Close unused channels; don't use channel names as authentication secrets.

**Why it matters / practical detail:** BroadcastChannel allows same-origin contexts to exchange messages, such as notifying another tab of a preference update. It is a transient messaging mechanism, not a persistent queue or authorization layer.

**Hinglish:** BroadcastChannel same-origin/partition-compatible contexts ke beech structured messages pass karta hai. Delivery queue ko durable database ya reliable lock na samjho.

**Example se samjho:** BroadcastChannel same-origin tabs ko transient messages send karne deta hai. Persistent database ya authorization layer nahi hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q324

**How does postMessage cross origin boundaries safely?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The sender constrains targetOrigin, and the recipient validates origin/source and message schema. Wildcard destinations should not carry sensitive data.

**Why it matters / practical detail:** Specify an exact expected target origin for outgoing messages and validate origin, source and payload shape before accepting incoming data. Never treat a message as trustworthy just because it uses a known event name.

**Hinglish:** postMessage mein exact targetOrigin choose karo; receiver event.origin, expected source aur data schema validate kare. Sensitive payload wildcard par mat bhejo.

**Example se samjho:** postMessage mein exact target origin specify karo. Incoming event ka origin/source aur payload validate karo; expected type/name alone sufficient nahi.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q325

**What does a Service Worker do?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It can intercept applicable network requests within its scope and support background event handling and caches. It has its own lifecycle and no direct DOM access.

**Why it matters / practical detail:** A service worker can intercept network requests within its scope, maintain application caches and support some background experiences. Its lifecycle is independent of an individual page and requires HTTPS-compatible deployment.

**Hinglish:** Service worker browser background event-driven worker hai jo applicable requests intercept, cache aur offline responses manage kar sakta hai; secure context required.

**Example se samjho:** Service worker scoped requests intercept/cache kar sakta hai aur page se alag lifecycle hoti hai. Secure context requirement aur scope dhyan se configure karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q326

**How should a new service worker version update cached assets?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Use versioned cache names, precache an intentional manifest, clean obsolete caches on activation and avoid serving incompatible old/new assets. Account for waiting clients.

**Why it matters / practical detail:** Version cached assets, activate updates carefully and remove caches that are no longer used after rollout. Avoid serving an old HTML shell with incompatible new code bundles during deployment.

**Hinglish:** New cache version prepare karo, activation par only owned stale caches clean karo. Existing clients ko mixed-version assets serve karne se breakage avoid karo.

**Example se samjho:** Cache versions manage karo aur activation par stale caches clean karo. Old HTML aur incompatible new bundles mix hone se app break ho sakta hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q327

**How does Cache Storage differ from HTTP cache?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Cache Storage allows programmatic request/response entries managed by scripts or service workers. HTTP cache obeys networking and response-header policies, independent of manual cache code.

**Why it matters / practical detail:** Cache Storage is an application-controlled request/response store, whereas HTTP caching follows browser and server caching semantics. You must define eviction and invalidation for application-managed entries.

**Hinglish:** Cache Storage explicit request-response storage hai service worker/app code control karta hai. HTTP cache browser protocol headers aur freshness rules handle karta hai.

**Example se samjho:** Cache Storage app-controlled response cache hai. HTTP cache headers/browser rules follow karta hai. Custom cache invalidation aur eviction khud manage karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q328

**What is stale-while-revalidate in application caching?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Serve a cached result promptly while updating it for future use. Never apply this blindly to personalized private or rapidly changing data.

**Why it matters / practical detail:** Serve a cached value immediately while refreshing it asynchronously, then replace it when newer data arrives. Sensitive or correctness-critical data may require stricter freshness and invalidation policies.

**Hinglish:** Cached response immediately show karo, background refresh se next view update karo. Personalized/stale-sensitive data ke liye freshness and isolation policy essential hai.

**Example se samjho:** Stale-while-revalidate cached response turant deta hai aur background refresh karta hai. Sensitive ya correctness-critical data mein freshness rules stricter chahiye.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q329

**How does a browser's History API avoid a full page reload?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** PushState and replaceState modify same-origin history entries without navigating the document. Handle popstate to restore route state.

**Why it matters / practical detail:** History pushState can update the URL and history entry while client code renders a new view. Reloading that deep link still requires the host to serve a suitable entry point.

**Hinglish:** pushState URL/history entry modify karta hai without full navigation. App route render khud manage karta hai aur back/forward popstate handle karta hai.

**Example se samjho:** SPA pushState se URL change karke app route render karti hai. Direct reload/deep link par server ko appropriate application shell dena padega.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q330

**What is WebSocket useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A persistent bidirectional message connection after a protocol handshake. Design reconnect, message validation, authentication and backpressure handling.

**Why it matters / practical detail:** A WebSocket allows bidirectional low-latency communication after a connection is established, useful for collaborative activity. Handle reconnect, backpressure and message validation as separate responsibilities.

**Hinglish:** WebSocket long-lived bidirectional message channel hai, chat/live state updates ke liye. Reconnect, authorization aur message limits define karo.

**Example se samjho:** WebSocket real-time bidirectional messages ke liye useful. Reconnect, backpressure aur message validation automatically solve nahi hote.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q331

**When is EventSource simpler than WebSocket?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Server-sent events provide a one-way server-to-client stream with automatic reconnection mechanisms. Use a separate request path for client commands.

**Why it matters / practical detail:** EventSource suits server-pushed one-way updates and provides a simpler text event stream with reconnect behavior. Use WebSocket if the feature requires frequent bidirectional messages.

**Hinglish:** Server-only streaming text updates ke liye EventSource simple HTTP event stream aur reconnect behavior deta hai. Client bidirectional messages chahiye toh WebSocket.

**Example se samjho:** Server se client updates ke liye EventSource simpler ho sakta hai. Continuous two-way messaging required ho toh WebSocket consider karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q332

**What is a ReadableStream useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Process data in chunks as it arrives instead of buffering the entire content. Coordinate consumption with cancellation, errors and backpressure.

**Why it matters / practical detail:** ReadableStream makes data available in chunks so the consumer can process it without waiting for the entire response. It is especially helpful for large downloads or incremental text parsing.

**Hinglish:** ReadableStream pieces mein data consume karta hai, full response memory mein collect karna compulsory nahi. Reader backpressure/cancellation respect karo.

**Example se samjho:** ReadableStream chunks process karne deta hai bina full response buffer hone ka wait. Large data mein peak memory aur latency improve ho sakti hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q333

**Why do streaming byte chunks need TextDecoder streaming mode?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A multibyte character can be split across chunks. Decode with stream:true between chunks and flush at completion to avoid corruption.

**Why it matters / practical detail:** UTF-8 sequences may cross a byte-buffer boundary. Streaming decode preserves partial character state between chunks instead of replacing split characters with incorrect text.

**Runnable illustration — TextDecoder split UTF-8**

```js
const bytes = new TextEncoder().encode('é');
const d = new TextDecoder();
const a = d.decode(bytes.slice(0, 1), { stream: true });
const b = d.decode(bytes.slice(1));
return [a, b];
```

**Expected JSON:**

```json
["","é"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o105)

**Hinglish:** Multibyte code point chunk boundary par split ho sakta hai. TextDecoder streaming mode incomplete bytes retain karta hai aur final flush complete decoding karta hai.

**Example se samjho:** UTF-8 character multiple chunks mein split ho sakta hai. Streaming TextDecoder partial bytes preserve karta hai taaki invalid replacement character na aaye.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q334

**What is fetch credential behavior designed to control?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The credentials option controls whether credentials accompany relevant fetches and whether credential-related response handling applies. Cross-origin requests also depend on CORS and cookie policies.

**Why it matters / practical detail:** Fetch credentials determine whether cookies and related authentication data may accompany requests and whether received credentials are respected. This does not override browser cross-origin or cookie policy restrictions.

**Hinglish:** Fetch credentials option decide karta hai applicable cookies/auth info request mein include ho aur response cookies respect hon. CORS aur SameSite policies still apply.

**Example se samjho:** Fetch credentials cookies/auth behavior control karte hain, par CORS aur cookie security policy override nahi hoti. Both sides configuration sahi chahiye.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)
