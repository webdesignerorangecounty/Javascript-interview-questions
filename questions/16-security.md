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

**Hinglish:** Same-origin policy malicious site ko doosre origin ki sensitive DOM/data read karne se restrict karti hai. Origin scheme, host aur port se determine hota hai.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q336

**What does CORS permit?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Servers use response headers to tell browsers which origins may read certain cross-origin responses. Nonbrowser clients aren't blocked in the same way, so enforce server-side authentication.

**Hinglish:** CORS server headers ke through selected cross-origin response reading allow karta hai. Ye authentication nahi aur non-browser clients ko restrict nahi karta.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q337

**When might a cross-origin request be preflighted?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When method or headers/content type fall outside CORS-safelisted conditions. The browser sends an OPTIONS request to check permission before the intended request.

**Hinglish:** Non-simple method, non-safelisted headers/content-type etc browser OPTIONS preflight trigger kar sakte hain, jisse server permission check hoti hai.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q338

**Why doesn't no-cors mode let you read an arbitrary third-party API?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It restricts request characteristics and generally yields an opaque response whose status/body aren't available to script. It does not bypass CORS.

**Hinglish:** no-cors arbitrary response data access nahi deta; response opaque hota hai. Request bhi restricted methods/headers ke saath ja sakti hai.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q339

**What is reflected XSS?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Untrusted request input is included in a response and interpreted as executable content. Contextual escaping and safe templates prevent code interpretation.

**Hinglish:** Reflected XSS mein untrusted request data unsafe output mein reflect hoke executable browser context banata hai. Contextual escaping aur safe templating use karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q340

**What is DOM-based XSS?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Client code sends attacker-controlled data from a source such as location into a dangerous DOM sink. Use safe APIs and avoid unsafe sinks or rigorously sanitize HTML.

**Hinglish:** DOM XSS client-side code untrusted input ko dangerous DOM sink mein daalne se hota hai. Safe text/API use aur sanitization protection hai.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q341

**What does Content Security Policy mitigate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It can constrain script sources, inline execution and other resource loads, reducing exploit impact. It is defense in depth, not a substitute for input handling.

**Hinglish:** CSP allowed script/resource locations aur execution patterns restrict karke injection impact reduce karta hai. Input handling ka replacement nahi.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q342

**What is Trusted Types intended to reduce?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It helps restrict assignment to dangerous DOM injection sinks to values created by vetted policies where supported. Policies must be carefully designed to avoid merely blessing unsafe strings.

**Hinglish:** Trusted Types supported browsers mein injection-sensitive sinks ko approved typed values require karne de sakta hai. Policies audited sanitization enforce karein.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q343

**What is CSRF?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A malicious site causes a victim's browser to send an authenticated action request to another site. SameSite policies and validated anti-CSRF tokens or origin checks can reduce risk.

**Hinglish:** CSRF attacker-controlled site victim ke browser credentials ke saath unintended action trigger kara sakti hai. Anti-CSRF token/origin checks/SameSite layered protections hain.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q344

**What does HttpOnly on a cookie prevent?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It prevents ordinary JavaScript from directly reading that cookie through document.cookie. It does not stop a compromised same-origin script from issuing authorized requests.

**Hinglish:** HttpOnly script APIs se cookie value read karna restrict karta hai. Browser eligible requests par still cookie bhej sakta hai; XSS actions fully prevent nahi.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q345

**What does Secure on a cookie communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The browser should send the cookie over secure transport under applicable rules. It doesn't encrypt application data at rest or make arbitrary endpoints trustworthy.

**Hinglish:** Secure cookies normally secure connection par hi transmit hoti hain. HttpOnly, SameSite aur server authorization separate security controls hain.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q346

**What does SameSite control?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It controls cookie sending in cross-site contexts according to Strict, Lax or None behavior and browser rules. It does not replace explicit authorization checks.

**Hinglish:** SameSite cross-site requests mein cookie sending behavior control karta hai. Strict/Lax/None choice app flow aur CSRF mitigations se match karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q347

**Why shouldn't secrets be embedded in frontend builds?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Bundled code and browser-visible runtime configuration are delivered to users. Move privileged operations to authenticated server endpoints and expose only public configuration.

**Hinglish:** Frontend bundles users inspect/download kar sakte hain, so API secrets hidden nahi. Privileged secret server-side store karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q348

**Why validate both client and server input?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Client validation improves feedback but users can bypass it. Server-side validation and authorization enforce security and data integrity independently.

**Hinglish:** Client validation UX improve karti hai, but direct API request bypass kar sakti hai. Server validation authoritative aur authorization mandatory hai.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q349

**What is the danger in merging untrusted object paths?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Attacker-controlled keys can reach prototypes or alter unexpected application state. Restrict paths and keys against an explicit schema rather than accepting arbitrary deep merges.

**Hinglish:** Untrusted nested keys merge karne se prototype properties affect ho sakti hain. Schema allowlist, safe own-property handling aur bounded object creation use karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q350

**Why isn't URL encoding alone sufficient against XSS?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Encoding rules depend on the sink. A string encoded for URLs can still become executable in HTML or script contexts; use appropriate context-specific protection.

**Hinglish:** URL encoding URL context ke liye hai, HTML/JS context ke liye sufficient nahi. Sink-specific escaping, safe DOM methods aur URL allowlist use karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q351

**What is Subresource Integrity?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A declared cryptographic digest allows the browser to reject mismatched externally loaded resources. It helps detect content changes but doesn't establish trust in a deliberately chosen malicious resource.

**Hinglish:** SRI resource bytes ko expected cryptographic hash se verify karta hai, modified CDN asset reject ho sakta hai. Correct crossorigin handling aur trusted hash management chahiye.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q352

**How should random session identifiers be generated?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Use a secure random generator and appropriate entropy on the server, or Web Crypto for applicable browser tokens. Never derive secrets from timestamps or Math.random alone.

**Hinglish:** Session IDs secure random generator se enough entropy ke saath banao, predictability remove karo. Rotation, expiry aur transport protection also important.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q353

**What is supply-chain risk for npm lifecycle scripts?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Installation may run dependency or project scripts with access to the build environment. Review dependencies and lockfiles, minimize privileges and choose trusted registries and packages.

**Hinglish:** Package install scripts local/CI permissions se code run kar sakti hain. Dependencies and lockfiles review, minimal privileges, registry integrity aur sandboxing consider karo.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q354

**Why avoid exposing user-sensitive data in analytics payloads?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Third-party scripts, logs and side channels may retain the data beyond intended use. Collect only necessary fields and redact identifiers according to consent and policy.

**Hinglish:** Analytics payload third-party processing aur long retention mein ja sakte hain. Sensitive values collect mat karo; data minimization and informed consent important.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)
