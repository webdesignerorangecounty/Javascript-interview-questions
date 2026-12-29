# DOM Events

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q280 · What is the Document Object Model?](#q280)
- [Q281 · How do querySelector and querySelectorAll differ?](#q281)
- [Q282 · What distinguishes a live HTMLCollection from a static NodeList?](#q282)
- [Q283 · Why prefer textContent for rendering user-provided text?](#q283)
- [Q284 · What does innerText consider that textContent doesn't?](#q284)
- [Q285 · How does DocumentFragment help DOM assembly?](#q285)
- [Q286 · What happens when appendChild receives an existing node?](#q286)
- [Q287 · What does cloneNode(true) include?](#q287)
- [Q288 · What is DOM event capturing?](#q288)
- [Q289 · Which nodes receive a bubbling event?](#q289)
- [Q290 · How do event.target and event.currentTarget differ?](#q290)
- [Q291 · What does preventDefault do?](#q291)
- [Q292 · What is stopImmediatePropagation used for?](#q292)
- [Q293 · What makes event delegation useful?](#q293)
- [Q294 · Why specify passive: true on suitable scroll listeners?](#q294)
- [Q295 · How can an event listener clean itself up?](#q295)
- [Q296 · What does the composed flag on an event control?](#q296)
- [Q297 · Why might event.composedPath be useful?](#q297)
- [Q298 · How does focusin differ from focus?](#q298)
- [Q299 · What is CustomEvent designed for?](#q299)
- [Q300 · What is MutationObserver used for?](#q300)
- [Q301 · What is ResizeObserver useful for?](#q301)
- [Q302 · What is IntersectionObserver good at?](#q302)
- [Q303 · What is the role of dataset?](#q303)
- [Q304 · When should element.classList be preferred over rewriting className?](#q304)
- [Q305 · What problem does getBoundingClientRect solve?](#q305)
- [Q306 · What causes forced synchronous layout?](#q306)
- [Q307 · Why should modal dialogs manage focus?](#q307)
- [Q308 · How do aria-live regions support dynamic updates?](#q308)

## Q280

**What is the Document Object Model?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** A tree-oriented API representing a document's nodes and related properties. JavaScript can traverse and modify that tree; DOM is a web platform API, not core ECMAScript.

**Hinglish:** DOM web document ko node tree ki tarah represent karta hai, jise APIs se read, traverse aur modify kar sakte ho.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q281

**How do querySelector and querySelectorAll differ?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** The first returns the first matching element or null. The latter returns a static NodeList of all matches; it isn't a live collection.

**Hinglish:** querySelector pehla CSS matching element ya null deta hai. querySelectorAll static NodeList of all matches deta hai.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q282

**What distinguishes a live HTMLCollection from a static NodeList?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A live collection reflects document mutations as they happen. A static list retains its original selection, which is often easier to iterate during DOM edits.

**Hinglish:** Live HTMLCollection DOM changes reflect karte hain; querySelectorAll ka static NodeList initial selection retain karta hai. Sab NodeLists static nahi.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q283

**Why prefer textContent for rendering user-provided text?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It inserts text rather than parsing markup. Setting innerHTML with unsanitized input can create attacker-controlled elements and execution paths.

**Hinglish:** textContent text ko markup parsing ke bina set karta hai. User input ko innerHTML mein direct concatenate karne se injection risk hota hai.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q284

**What does innerText consider that textContent doesn't?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** InnerText reflects rendered text with layout-aware treatment of visibility and line breaks. Reading it can require layout work, whereas textContent reflects node text data.

**Hinglish:** innerText rendered appearance, hidden content aur line breaks consider karta hai. textContent DOM text data direct collect karta hai.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q285

**How does DocumentFragment help DOM assembly?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It groups detached nodes before insertion into a document. Inserting the fragment moves its children, which can simplify building a subtree.

**Hinglish:** DocumentFragment detached container mein nodes assemble karo, phir insert par uske children target mein move ho jaate hain. Fragment wrapper insert nahi hota.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q286

**What happens when appendChild receives an existing node?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The node is moved to the destination, not automatically cloned. Clone explicitly if both positions must have distinct nodes.

**Hinglish:** appendChild existing node ko clone nahi karta; previous parent se remove karke naye parent mein move karta hai.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q287

**What does cloneNode(true) include?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It recursively clones descendants and attributes. Event listeners installed with addEventListener and arbitrary expando properties are not generally copied.

**Hinglish:** cloneNode(true) descendant nodes/attributes copy karta hai, but addEventListener handlers aur arbitrary JS properties generally copy nahi hote.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q288

**What is DOM event capturing?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The capture phase traverses ancestors toward the event target, allowing ancestor handlers registered with capture to observe the event before target processing.

**Hinglish:** Capture event propagation root ancestors se target ki taraf hoti hai. addEventListener capture true se ancestor pre-target stage notice kar sakta hai.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q289

**Which nodes receive a bubbling event?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** After target processing, bubbling events travel through applicable ancestors. Not every event bubbles; propagation can also be interrupted.

**Hinglish:** Bubble-enabled event target ke baad ancestors ki taraf propagate karta hai. Non-bubbling event ke liye capture ya direct listener use karo.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q290

**How do event.target and event.currentTarget differ?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Target describes the event target as exposed to the current listener, potentially retargeted through shadow DOM. CurrentTarget is the object executing the listener.

**Hinglish:** event.target original/retargeted event source identify karta hai. currentTarget woh node hai jiska handler abhi execute ho raha hai.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q291

**What does preventDefault do?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It asks the browser to cancel the event's default action if cancelable and the listener is allowed to cancel. It doesn't stop propagation.

**Hinglish:** preventDefault cancelable event ki browser default action cancel karne ka request hai. Propagation automatic stop nahi hoti; passive listeners prevent nahi karte.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q292

**What is stopImmediatePropagation used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It prevents later listeners for that event on the current target as well as further propagation. StopPropagation alone doesn't stop same-target listeners.

**Hinglish:** stopImmediatePropagation current target par baaki listeners aur further propagation stop karta hai. Normal stopPropagation same-target baaki listeners stop nahi karta.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q293

**What makes event delegation useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** An ancestor listens once and determines which descendant triggered a relevant event, supporting dynamic lists. Use closest and verify containment; respect nonbubbling and shadow boundaries.

**Hinglish:** Parent listener child events inspect karke dynamic items handle kar sakta hai. Har child par separate listener attach karne ki zarurat kam hoti hai.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q294

**Why specify passive: true on suitable scroll listeners?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It tells the browser the handler won't cancel the event, potentially improving scrolling responsiveness. Calling preventDefault from a passive handler has no effect.

**Hinglish:** Passive listener browser ko batata hai default scrolling cancel nahi hogi, jisse scroll processing optimize ho sakti hai. preventDefault passive handler mein effective nahi.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q295

**How can an event listener clean itself up?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Use once for a one-time callback, removeEventListener with the original listener and matching capture flag, or an AbortSignal tied to the listener lifecycle.

**Hinglish:** once option automatic one-call removal, AbortSignal explicit group cleanup, ya same callback/capture se removeEventListener use kar sakte ho.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q296

**What does the composed flag on an event control?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It determines whether an event is allowed to cross a shadow DOM boundary. Bubbling and composed are separate flags.

**Hinglish:** composed event ko shadow DOM boundary cross karne ki permission deta hai. Bubbling flag alag decide karta hai propagation behavior.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q297

**Why might event.composedPath be useful?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It returns the applicable invocation path including certain shadow-tree nodes, subject to encapsulation. It helps reason about event delegation in component trees.

**Hinglish:** composedPath actual propagation chain ke exposed nodes deta hai, shadow boundary retargeting mein target alone se zyada context. Closed root concealment rules apply.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q298

**How does focusin differ from focus?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Focusin bubbles; focus ordinarily does not. A delegated focus listener may use focusin or a capture-phase listener.

**Hinglish:** focusin bubbles karta hai, focus generally bubble nahi karta. Delegated form focus interactions ke liye focusin convenient hai.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q299

**What is CustomEvent designed for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Dispatching application-defined DOM events with optional detail data. Specify bubbling/composed behavior intentionally and avoid exposing sensitive details across boundaries.

**Hinglish:** CustomEvent detail field ke saath app-defined events dispatch karne deta hai. Event name, bubbling aur composed options intentional choose karo.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q300

**What is MutationObserver used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Observing selected DOM mutations asynchronously in batches. Disconnect when no longer needed; it isn't a replacement for layout measurements.

**Hinglish:** MutationObserver DOM changes observe karta hai aur records batch mein asynchronous callback mein milte hain. Use remove/cleanup when no longer needed.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q301

**What is ResizeObserver useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Responding to observed element size changes. Avoid causing resize feedback loops by repeatedly changing the layout based on the reported dimensions.

**Hinglish:** ResizeObserver element ke size changes observe karta hai, not just viewport resize. Responsive component layout react kar sakta hai; feedback loops avoid karo.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q302

**What is IntersectionObserver good at?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Asynchronous approximate detection of intersection with a viewport/root, useful for lazy loading or visibility thresholds. It isn't a precise pixel-hit-testing solution.

**Hinglish:** IntersectionObserver element ka viewport/root se intersection async report karta hai. Lazy loading aur visibility threshold tracking ke liye useful, pixel-perfect continuous tracker nahi.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q303

**What is the role of dataset?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It exposes data-* attributes via a DOMStringMap using transformed property names. Values are strings; parse or validate them before numeric or JSON use.

**Hinglish:** dataset DOM element ke data-* attributes ko camelCase property names se expose karta hai. Values strings hote hain; numeric conversion explicit karo.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q304

**When should element.classList be preferred over rewriting className?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It supports targeted token add/remove/toggle instead of replacing all classes. This reduces accidental loss of classes controlled by other behavior.

**Hinglish:** classList individual classes add/remove/toggle karta hai without unrelated classes replace kiye. Direct className rewrite tab karo jab complete desired string known ho.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q305

**What problem does getBoundingClientRect solve?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It gives the element's border-box geometry relative to the viewport, accounting for scrolling and transforms. Measure at a suitable time to avoid layout thrashing.

**Hinglish:** getBoundingClientRect viewport-relative box bounds deta hai, scrolling offsets affect hote hain. Positioning aur visible area calculate karne mein convenient hai.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q306

**What causes forced synchronous layout?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Reading layout-dependent information after changing style or DOM can force the browser to calculate layout before returning. Batch reads and writes to reduce repeated work.

**Hinglish:** DOM style write ke turant baad layout-dependent read browser ko pending layout synchronously calculate karwa sakta hai. Reads aur writes batch karo.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q307

**Why should modal dialogs manage focus?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Keyboard users need a predictable initial focus point, containment when modal, escape behavior and restoration on close. Prefer accessible native dialog behavior where appropriate.

**Hinglish:** Modal open par focus andar le jao, keyboard focus interaction contain karo, close par trigger restore karo. Screen reader aur keyboard users otherwise lose context.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q308

**How do aria-live regions support dynamic updates?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They announce relevant textual changes to assistive technologies without moving focus. Use suitable politeness levels and avoid excessively frequent announcements.

**Hinglish:** aria-live region updates assistive technology announce kar sakti hai, bina focus move kiye. Appropriate politeness aur concise text use karo.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)
