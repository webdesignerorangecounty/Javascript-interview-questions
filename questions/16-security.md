# Security

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q335 · What is the same-origin policy protecting?](#q335)
- [Q336 · What does CORS permit?](#q336)
- [Q337 · When might a cross-origin request be preflighted?](#q337)
- [Q338 · Why doesn't no-cors mode let you read an arbitrary third-party API?](#q338)
- [Q339 · What is reflected XSS?](#q339)
- [Q340 · What is DOM-based XSS?](#q340)
- [Q341 · What does Content Security Policy mitigate?](#q341)
- [Q342 · What is Trusted Types intended to reduce?](#q342)
- [Q343 · What is CSRF?](#q343)
- [Q344 · What does HttpOnly on a cookie prevent?](#q344)
- [Q345 · What does Secure on a cookie communicate?](#q345)
- [Q346 · What does SameSite control?](#q346)
- [Q347 · Why shouldn't secrets be embedded in frontend builds?](#q347)
- [Q348 · Why validate both client and server input?](#q348)
- [Q349 · What is the danger in merging untrusted object paths?](#q349)
- [Q350 · Why isn't URL encoding alone sufficient against XSS?](#q350)
- [Q351 · What is Subresource Integrity?](#q351)
- [Q352 · How should random session identifiers be generated?](#q352)
- [Q353 · What is supply-chain risk for npm lifecycle scripts?](#q353)
- [Q354 · Why avoid exposing user-sensitive data in analytics payloads?](#q354)

## Q335

**What is the same-origin policy protecting?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It limits cross-origin access to documents and responses based on scheme, host and port. It is a browser security boundary rather than a server authorization mechanism.

**Why it matters / practical detail:** The same-origin policy limits how a page can read sensitive data belonging to other origins while allowing some cross-origin resource loading. It is an important isolation mechanism, not an authentication system.

**Hinglish:** Same-origin policy malicious site ko doosre origin ki sensitive DOM/data read karne se restrict karti hai. Origin scheme, host aur port se determine hota hai.

**Example se samjho:** Same-origin policy dusre origin ka sensitive response read karne par restrictions lagati hai. Ye authentication/authorization ka substitute nahi.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q336

**What does CORS permit?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Servers use response headers to tell browsers which origins may read certain cross-origin responses. Nonbrowser clients aren't blocked in the same way, so enforce server-side authentication.

**Why it matters / practical detail:** CORS headers enable a server to permit specified cross-origin reads. They do not authenticate the caller or prevent non-browser clients from sending requests.

**Hinglish:** CORS server headers ke through selected cross-origin response reading allow karta hai. Ye authentication nahi aur non-browser clients ko restrict nahi karta.

**Example se samjho:** CORS server ki browser cross-origin read permission hai. Caller authentication nahi karti aur non-browser client requests ko universally block nahi karti.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q337

**When might a cross-origin request be preflighted?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When method or headers/content type fall outside CORS-safelisted conditions. The browser sends an OPTIONS request to check permission before the intended request.

**Why it matters / practical detail:** A preflight lets the browser check whether requested cross-origin methods or headers are accepted before sending certain requests. Configure the server's allowed methods, headers and origins rather than bypassing restrictions.

**Hinglish:** Non-simple method, non-safelisted headers/content-type etc browser OPTIONS preflight trigger kar sakte hain, jisse server permission check hoti hai.

**Example se samjho:** Preflight requested method/header ki permission check karta hai. Server CORS configuration correct karo, browser restrictions bypass mat karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q338

**Why doesn't no-cors mode let you read an arbitrary third-party API?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It restricts request characteristics and generally yields an opaque response whose status/body aren't available to script. It does not bypass CORS.

**Why it matters / practical detail:** No-cors produces an opaque response whose useful status and body are unavailable to script. Access to JSON from another origin still needs an appropriate server or authorized API configuration.

**Hinglish:** no-cors arbitrary response data access nahi deta; response opaque hota hai. Request bhi restricted methods/headers ke saath ja sakti hai.

**Example se samjho:** no-cors response opaque hota hai, body/status readable nahi. Cross-origin JSON ke liye server ki proper CORS permission ya authorized endpoint chahiye.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q339

**What is reflected XSS?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Untrusted request input is included in a response and interpreted as executable content. Contextual escaping and safe templates prevent code interpretation.

**Why it matters / practical detail:** A server may include untrusted request data in its rendered response, where it can be interpreted as active markup if improperly handled. Use contextual output escaping and avoid unnecessary executable contexts.

**Hinglish:** Reflected XSS mein untrusted request data unsafe output mein reflect hoke executable browser context banata hai. Contextual escaping aur safe templating use karo.

**Example se samjho:** Request ka untrusted data response markup mein reflect ho sakta hai. Context-specific escaping aur safe rendering se active interpretation roko.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q340

**What is DOM-based XSS?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Client code sends attacker-controlled data from a source such as location into a dangerous DOM sink. Use safe APIs and avoid unsafe sinks or rigorously sanitize HTML.

**Why it matters / practical detail:** Client code can introduce unsafe content from a URL or another source into a dangerous DOM sink even when the server response itself is static. Prefer safe text APIs and validate data before rendering.

**Hinglish:** DOM XSS client-side code untrusted input ko dangerous DOM sink mein daalne se hota hai. Safe text/API use aur sanitization protection hai.

**Example se samjho:** Static server page hone par bhi client URL data unsafe DOM sink mein daal sakta hai. textContent jaise safe API aur input validation use karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q341

**What does Content Security Policy mitigate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It can constrain script sources, inline execution and other resource loads, reducing exploit impact. It is defense in depth, not a substitute for input handling.

**Why it matters / practical detail:** CSP constrains where a page may load or execute certain resources and can reduce the impact of injection mistakes. It complements safe DOM rendering and is not a replacement for it.

**Hinglish:** CSP allowed script/resource locations aur execution patterns restrict karke injection impact reduce karta hai. Input handling ka replacement nahi.

**Example se samjho:** CSP allowed resource/execution origins constrain karti hai, injection impact reduce kar sakti hai. Safe rendering aur escaping phir bhi chahiye.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q342

**What is Trusted Types intended to reduce?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It helps restrict assignment to dangerous DOM injection sinks to values created by vetted policies where supported. Policies must be carefully designed to avoid merely blessing unsafe strings.

**Why it matters / practical detail:** Trusted Types can require certain DOM sinks to receive vetted values rather than arbitrary strings. Keep policies narrowly scoped to approved transformations instead of making a policy that trusts everything.

**Hinglish:** Trusted Types supported browsers mein injection-sensitive sinks ko approved typed values require karne de sakta hai. Policies audited sanitization enforce karein.

**Example se samjho:** Trusted Types dangerous sinks ke liye approved typed value demand kar sakta hai. Policy sab strings blindly trust kare toh protection ka purpose lose ho jaata hai.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q343

**What is CSRF?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A malicious site causes a victim's browser to send an authenticated action request to another site. SameSite policies and validated anti-CSRF tokens or origin checks can reduce risk.

**Why it matters / practical detail:** CSRF abuses a browser's existing authenticated state to cause an unwanted action at another site. Use appropriate anti-CSRF protections and authorization checks when cookie-based requests can change state.

**Hinglish:** CSRF attacker-controlled site victim ke browser credentials ke saath unintended action trigger kara sakti hai. Anti-CSRF token/origin checks/SameSite layered protections hain.

**Example se samjho:** CSRF existing logged-in browser context ka misuse karta hai. State-changing cookie requests par anti-CSRF aur authorization checks zaroori hain.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q344

**What does HttpOnly on a cookie prevent?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It prevents ordinary JavaScript from directly reading that cookie through document.cookie. It does not stop a compromised same-origin script from issuing authorized requests.

**Why it matters / practical detail:** HttpOnly prevents script from directly reading a cookie, reducing exposure of session identifiers to injected scripts. It does not prevent the browser from attaching the cookie to allowed requests.

**Hinglish:** HttpOnly script APIs se cookie value read karna restrict karta hai. Browser eligible requests par still cookie bhej sakta hai; XSS actions fully prevent nahi.

**Example se samjho:** HttpOnly se JS cookie value direct read nahi kar paati. Browser eligible request mein cookie attach kar sakta hai, isliye XSS/CSRF controls phir bhi zaroori.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q345

**What does Secure on a cookie communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The browser should send the cookie over secure transport under applicable rules. It doesn't encrypt application data at rest or make arbitrary endpoints trustworthy.

**Why it matters / practical detail:** Secure directs browsers to send a cookie over appropriate secure transport. It does not encrypt cookie values at rest or make application authorization safe by itself.

**Hinglish:** Secure cookies normally secure connection par hi transmit hoti hain. HttpOnly, SameSite aur server authorization separate security controls hain.

**Example se samjho:** Secure cookie HTTPS-like secure transport tak sending restrict karta hai. Stored cookie encrypt karne ya authorization guarantee karne ka feature nahi.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q346

**What does SameSite control?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It controls cookie sending in cross-site contexts according to Strict, Lax or None behavior and browser rules. It does not replace explicit authorization checks.

**Why it matters / practical detail:** SameSite limits some cross-site cookie sending, with different behavior for Strict, Lax and None. Choose the mode according to legitimate navigation and authentication flows while maintaining other CSRF defenses.

**Hinglish:** SameSite cross-site requests mein cookie sending behavior control karta hai. Strict/Lax/None choice app flow aur CSRF mitigations se match karo.

**Example se samjho:** SameSite cross-site sending control karta hai. Strict/Lax/None ka selection auth/navigation requirements se karo aur CSRF checks bhi rakho.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q347

**Why shouldn't secrets be embedded in frontend builds?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Bundled code and browser-visible runtime configuration are delivered to users. Move privileged operations to authenticated server endpoints and expose only public configuration.

**Why it matters / practical detail:** Anything shipped in a frontend bundle can be inspected by its recipient, regardless of obfuscation or environment variable syntax. Keep privileged credentials behind an authorized server boundary.

**Hinglish:** Frontend bundles users inspect/download kar sakte hain, so API secrets hidden nahi. Privileged secret server-side store karo.

**Example se samjho:** Frontend build mein bundled secret user inspect kar sakta hai, obfuscation safety nahi. Privileged credential authorized server side par rakho.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q348

**Why validate both client and server input?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Client validation improves feedback but users can bypass it. Server-side validation and authorization enforce security and data integrity independently.

**Why it matters / practical detail:** Client validation improves immediate feedback and usability, but a request can be created without the UI. The server must enforce the authoritative schema, limits and authorization independently.

**Hinglish:** Client validation UX improve karti hai, but direct API request bypass kar sakti hai. Server validation authoritative aur authorization mandatory hai.

**Example se samjho:** Client validation UX improve karti hai, par request UI ke bina bhi aa sakti hai. Server authoritative validation aur authorization independently kare.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q349

**What is the danger in merging untrusted object paths?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Attacker-controlled keys can reach prototypes or alter unexpected application state. Restrict paths and keys against an explicit schema rather than accepting arbitrary deep merges.

**Why it matters / practical detail:** Deep merge helpers that accept arbitrary user-controlled property paths can change unexpected shared objects. Reject prohibited paths and use an explicit key/schema allowlist rather than blindly traversing input.

**Hinglish:** Untrusted nested keys merge karne se prototype properties affect ho sakti hain. Schema allowlist, safe own-property handling aur bounded object creation use karo.

**Example se samjho:** Untrusted arbitrary nested paths merge karna unexpected object/prototype changes trigger kar sakta hai. Schema allowlist aur safe path handling use karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q350

**Why isn't URL encoding alone sufficient against XSS?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Encoding rules depend on the sink. A string encoded for URLs can still become executable in HTML or script contexts; use appropriate context-specific protection.

**Why it matters / practical detail:** URL encoding protects the structure of URL components, not text embedded into HTML or script execution contexts. Apply the correct encoding or safe DOM API for the final sink.

**Hinglish:** URL encoding URL context ke liye hai, HTML/JS context ke liye sufficient nahi. Sink-specific escaping, safe DOM methods aur URL allowlist use karo.

**Example se samjho:** URL encode karna HTML/script context safe nahi banata. Final output sink ke according correct escaping ya safe DOM API choose karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q351

**What is Subresource Integrity?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A declared cryptographic digest allows the browser to reject mismatched externally loaded resources. It helps detect content changes but doesn't establish trust in a deliberately chosen malicious resource.

**Why it matters / practical detail:** Subresource Integrity verifies a fetched static resource against an expected cryptographic digest. Updating a dependency requires updating the digest; it does not protect resources missing integrity metadata.

**Hinglish:** SRI resource bytes ko expected cryptographic hash se verify karta hai, modified CDN asset reject ho sakta hai. Correct crossorigin handling aur trusted hash management chahiye.

**Example se samjho:** SRI resource ko expected hash se verify karta hai. Asset update par hash update chahiye, aur bina integrity metadata wale resources automatically covered nahi.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q352

**How should random session identifiers be generated?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Use a secure random generator and appropriate entropy on the server, or Web Crypto for applicable browser tokens. Never derive secrets from timestamps or Math.random alone.

**Why it matters / practical detail:** Use cryptographic randomness with sufficient entropy and treat tokens as opaque credentials. Avoid deriving identifiers from timestamps or other predictable application state.

**Hinglish:** Session IDs secure random generator se enough entropy ke saath banao, predictability remove karo. Rotation, expiry aur transport protection also important.

**Example se samjho:** Session ID ke liye crypto-secure random entropy use karo. Timestamp/sequence se predictable token banana risk hai, credential opaque rakho.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q353

**What is supply-chain risk for npm lifecycle scripts?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Installation may run dependency or project scripts with access to the build environment. Review dependencies and lockfiles, minimize privileges and choose trusted registries and packages.

**Why it matters / practical detail:** Installation scripts can execute code during dependency installation with the process's permissions. Review new packages and lockfile changes and restrict installation permissions in controlled build environments.

**Hinglish:** Package install scripts local/CI permissions se code run kar sakti hain. Dependencies and lockfiles review, minimal privileges, registry integrity aur sandboxing consider karo.

**Example se samjho:** npm lifecycle scripts install par code run kar sakte hain. Package/lockfile review aur least-privilege build environment supply-chain risk kam karte hain.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q354

**Why avoid exposing user-sensitive data in analytics payloads?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Third-party scripts, logs and side channels may retain the data beyond intended use. Collect only necessary fields and redact identifiers according to consent and policy.

**Why it matters / practical detail:** An analytics event can retain user data in external systems far beyond its original purpose. Collect the minimal non-sensitive attributes necessary for measuring behavior and avoid raw credentials or private text.

**Hinglish:** Analytics payload third-party processing aur long retention mein ja sakte hain. Sensitive values collect mat karo; data minimization and informed consent important.

**Example se samjho:** Analytics payload external systems mein long time retain ho sakta hai. Required minimal properties bhejo, private text/token/customer records nahi.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)
