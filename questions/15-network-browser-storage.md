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

**English:** A promise for a Response, usually once response headers become available. Reading the body requires another asynchronous operation.

**Hinglish:** fetch Response ka promise return karta hai; body separately stream/read/parse hoti hai. Request complete and body fully consumed ek hi cheez nahi.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q310

**Does fetch reject for a 404 or 500?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Usually not merely because of HTTP status. Inspect response.ok or status; fetch rejects for failures such as network errors or an abort.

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

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q311

**Why can't a Response body simply be parsed twice?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The body stream is consumed by reading unless cloned or buffered before subsequent reads. Plan a single decoding path to avoid wasted memory.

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

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q312

**When is Response.clone useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It tees a response body for two independent consumers, such as cache and application processing. Uneven consumers may increase buffering, so avoid indiscriminate cloning of huge responses.

**Hinglish:** Response.clone body ko separate readers use karne deta hai, jaise cache aur UI. Large slow branch buffering memory consume kar sakti hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q313

**How can URLSearchParams help query strings?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It provides query parameter construction and encoding with repeated-key support. Use append/getAll for multiple values rather than assuming keys are unique.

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

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q314

**What does URL constructor resolve?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It parses an absolute URL or resolves a relative reference against an explicit base. Validation of protocols and destination is still required.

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

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q315

**What is FormData designed to represent?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A collection of form fields including binary Blob/File values. When passing it to fetch, allow the browser to set the corresponding multipart boundary.

**Hinglish:** FormData form fields aur binary file parts represent karta hai, multipart upload ke liye. Browser-generated Content-Type boundary manually overwrite mat karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q316

**What is the difference between Blob and File?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Blob represents immutable binary data with size/type. File extends Blob with file-related metadata such as name; do not trust the supplied filename/type for server validation.

**Hinglish:** Blob raw binary/text bytes with size/type represent karta hai; File blob ke saath filename aur lastModified metadata add karta hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q317

**How can object URLs cause memory retention?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** URL.createObjectURL makes a reference that can keep a Blob alive. Revoke it once consumers no longer need it.

**Hinglish:** createObjectURL browser resource ko address assign karta hai. Use ke baad revokeObjectURL karna chahiye, warna backing data longer live reh sakta hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q318

**What does localStorage provide?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Synchronous origin-scoped string storage persisted across sessions subject to browser policies. Avoid large data, secrets and treating it as trusted input.

**Hinglish:** localStorage same-origin synchronous string key-value store hai, sessions ke across persist ho sakta hai. Quota/security constraints aur sensitive data risk hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q319

**What distinguishes sessionStorage?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It is scoped to an origin within a top-level browsing context, persisting through reloads but generally ending with that page session.

**Hinglish:** sessionStorage origin aur top-level browsing context ke hisab se scoped hota hai. Tab reload survive kar sakta hai, normal close par session end.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q320

**What kind of browser data suits IndexedDB?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Larger structured datasets and asynchronous indexed transactions. Handle schema upgrades, transaction lifetimes, quota and failures rather than treating it as unlimited storage.

**Hinglish:** IndexedDB larger structured records, indexes aur transactions ke liye asynchronous store hai. Offline cache aur local datasets use cases hain.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q321

**Why can awaiting unrelated work inside an IndexedDB transaction be unsafe?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The transaction can become inactive or commit when it has no pending operations. Structure database requests within the appropriate transaction lifecycle.

**Hinglish:** IndexedDB transaction unrelated promise await ke beech inactive/auto-commit ho sakti hai. Requests transaction lifetime mein sequence karo, unrelated network await outside rakho.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q322

**What does a storage event communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Other documents sharing a relevant storage area can receive updates when storage changes. Typically the writing document does not receive its own event.

**Hinglish:** storage event doosre compatible browsing context ko storage key/value change notify karta hai. Change karne wali same window par generally event nahi fire.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q323

**What is BroadcastChannel used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Same-origin browsing contexts can exchange messages through a named channel. Close unused channels; don't use channel names as authentication secrets.

**Hinglish:** BroadcastChannel same-origin/partition-compatible contexts ke beech structured messages pass karta hai. Delivery queue ko durable database ya reliable lock na samjho.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q324

**How does postMessage cross origin boundaries safely?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The sender constrains targetOrigin, and the recipient validates origin/source and message schema. Wildcard destinations should not carry sensitive data.

**Hinglish:** postMessage mein exact targetOrigin choose karo; receiver event.origin, expected source aur data schema validate kare. Sensitive payload wildcard par mat bhejo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q325

**What does a Service Worker do?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It can intercept applicable network requests within its scope and support background event handling and caches. It has its own lifecycle and no direct DOM access.

**Hinglish:** Service worker browser background event-driven worker hai jo applicable requests intercept, cache aur offline responses manage kar sakta hai; secure context required.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q326

**How should a new service worker version update cached assets?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Use versioned cache names, precache an intentional manifest, clean obsolete caches on activation and avoid serving incompatible old/new assets. Account for waiting clients.

**Hinglish:** New cache version prepare karo, activation par only owned stale caches clean karo. Existing clients ko mixed-version assets serve karne se breakage avoid karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q327

**How does Cache Storage differ from HTTP cache?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Cache Storage allows programmatic request/response entries managed by scripts or service workers. HTTP cache obeys networking and response-header policies, independent of manual cache code.

**Hinglish:** Cache Storage explicit request-response storage hai service worker/app code control karta hai. HTTP cache browser protocol headers aur freshness rules handle karta hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q328

**What is stale-while-revalidate in application caching?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Serve a cached result promptly while updating it for future use. Never apply this blindly to personalized private or rapidly changing data.

**Hinglish:** Cached response immediately show karo, background refresh se next view update karo. Personalized/stale-sensitive data ke liye freshness and isolation policy essential hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q329

**How does a browser's History API avoid a full page reload?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** PushState and replaceState modify same-origin history entries without navigating the document. Handle popstate to restore route state.

**Hinglish:** pushState URL/history entry modify karta hai without full navigation. App route render khud manage karta hai aur back/forward popstate handle karta hai.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q330

**What is WebSocket useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A persistent bidirectional message connection after a protocol handshake. Design reconnect, message validation, authentication and backpressure handling.

**Hinglish:** WebSocket long-lived bidirectional message channel hai, chat/live state updates ke liye. Reconnect, authorization aur message limits define karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q331

**When is EventSource simpler than WebSocket?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Server-sent events provide a one-way server-to-client stream with automatic reconnection mechanisms. Use a separate request path for client commands.

**Hinglish:** Server-only streaming text updates ke liye EventSource simple HTTP event stream aur reconnect behavior deta hai. Client bidirectional messages chahiye toh WebSocket.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q332

**What is a ReadableStream useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Process data in chunks as it arrives instead of buffering the entire content. Coordinate consumption with cancellation, errors and backpressure.

**Hinglish:** ReadableStream pieces mein data consume karta hai, full response memory mein collect karna compulsory nahi. Reader backpressure/cancellation respect karo.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q333

**Why do streaming byte chunks need TextDecoder streaming mode?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A multibyte character can be split across chunks. Decode with stream:true between chunks and flush at completion to avoid corruption.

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

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)

---

## Q334

**What is fetch credential behavior designed to control?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The credentials option controls whether credentials accompany relevant fetches and whether credential-related response handling applies. Cross-origin requests also depend on CORS and cookie policies.

**Hinglish:** Fetch credentials option decide karta hai applicable cookies/auth info request mein include ho aur response cookies respect hon. CORS aur SameSite policies still apply.

</details>

[Back to chapter](#network-browser-storage) · [All topics](../README.md#interview-theory)
