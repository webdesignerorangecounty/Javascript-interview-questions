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

It limits cross-origin access to documents and responses based on scheme, host and port. It is a browser security boundary rather than a server authorization mechanism.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q336

**What does CORS permit?**

Level: Intermediate

<details><summary>Interview answer</summary>

Servers use response headers to tell browsers which origins may read certain cross-origin responses. Nonbrowser clients aren't blocked in the same way, so enforce server-side authentication.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q337

**When might a cross-origin request be preflighted?**

Level: Intermediate

<details><summary>Interview answer</summary>

When method or headers/content type fall outside CORS-safelisted conditions. The browser sends an OPTIONS request to check permission before the intended request.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q338

**Why doesn't no-cors mode let you read an arbitrary third-party API?**

Level: Intermediate

<details><summary>Interview answer</summary>

It restricts request characteristics and generally yields an opaque response whose status/body aren't available to script. It does not bypass CORS.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q339

**What is reflected XSS?**

Level: Intermediate

<details><summary>Interview answer</summary>

Untrusted request input is included in a response and interpreted as executable content. Contextual escaping and safe templates prevent code interpretation.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q340

**What is DOM-based XSS?**

Level: Intermediate

<details><summary>Interview answer</summary>

Client code sends attacker-controlled data from a source such as location into a dangerous DOM sink. Use safe APIs and avoid unsafe sinks or rigorously sanitize HTML.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q341

**What does Content Security Policy mitigate?**

Level: Intermediate

<details><summary>Interview answer</summary>

It can constrain script sources, inline execution and other resource loads, reducing exploit impact. It is defense in depth, not a substitute for input handling.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q342

**What is Trusted Types intended to reduce?**

Level: Advanced

<details><summary>Interview answer</summary>

It helps restrict assignment to dangerous DOM injection sinks to values created by vetted policies where supported. Policies must be carefully designed to avoid merely blessing unsafe strings.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q343

**What is CSRF?**

Level: Intermediate

<details><summary>Interview answer</summary>

A malicious site causes a victim's browser to send an authenticated action request to another site. SameSite policies and validated anti-CSRF tokens or origin checks can reduce risk.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q344

**What does HttpOnly on a cookie prevent?**

Level: Intermediate

<details><summary>Interview answer</summary>

It prevents ordinary JavaScript from directly reading that cookie through document.cookie. It does not stop a compromised same-origin script from issuing authorized requests.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q345

**What does Secure on a cookie communicate?**

Level: Intermediate

<details><summary>Interview answer</summary>

The browser should send the cookie over secure transport under applicable rules. It doesn't encrypt application data at rest or make arbitrary endpoints trustworthy.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q346

**What does SameSite control?**

Level: Intermediate

<details><summary>Interview answer</summary>

It controls cookie sending in cross-site contexts according to Strict, Lax or None behavior and browser rules. It does not replace explicit authorization checks.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q347

**Why shouldn't secrets be embedded in frontend builds?**

Level: Intermediate

<details><summary>Interview answer</summary>

Bundled code and browser-visible runtime configuration are delivered to users. Move privileged operations to authenticated server endpoints and expose only public configuration.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q348

**Why validate both client and server input?**

Level: Intermediate

<details><summary>Interview answer</summary>

Client validation improves feedback but users can bypass it. Server-side validation and authorization enforce security and data integrity independently.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q349

**What is the danger in merging untrusted object paths?**

Level: Advanced

<details><summary>Interview answer</summary>

Attacker-controlled keys can reach prototypes or alter unexpected application state. Restrict paths and keys against an explicit schema rather than accepting arbitrary deep merges.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q350

**Why isn't URL encoding alone sufficient against XSS?**

Level: Intermediate

<details><summary>Interview answer</summary>

Encoding rules depend on the sink. A string encoded for URLs can still become executable in HTML or script contexts; use appropriate context-specific protection.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q351

**What is Subresource Integrity?**

Level: Advanced

<details><summary>Interview answer</summary>

A declared cryptographic digest allows the browser to reject mismatched externally loaded resources. It helps detect content changes but doesn't establish trust in a deliberately chosen malicious resource.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q352

**How should random session identifiers be generated?**

Level: Intermediate

<details><summary>Interview answer</summary>

Use a secure random generator and appropriate entropy on the server, or Web Crypto for applicable browser tokens. Never derive secrets from timestamps or Math.random alone.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q353

**What is supply-chain risk for npm lifecycle scripts?**

Level: Advanced

<details><summary>Interview answer</summary>

Installation may run dependency or project scripts with access to the build environment. Review dependencies and lockfiles, minimize privileges and choose trusted registries and packages.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)

---

## Q354

**Why avoid exposing user-sensitive data in analytics payloads?**

Level: Intermediate

<details><summary>Interview answer</summary>

Third-party scripts, logs and side channels may retain the data beyond intended use. Collect only necessary fields and redact identifiers according to consent and policy.

</details>

[Back to chapter](#security) · [All topics](../README.md#interview-theory)
