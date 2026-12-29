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

A tree-oriented API representing a document's nodes and related properties. JavaScript can traverse and modify that tree; DOM is a web platform API, not core ECMAScript.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q281

**How do querySelector and querySelectorAll differ?**

Level: Beginner

<details><summary>Interview answer</summary>

The first returns the first matching element or null. The latter returns a static NodeList of all matches; it isn't a live collection.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q282

**What distinguishes a live HTMLCollection from a static NodeList?**

Level: Intermediate

<details><summary>Interview answer</summary>

A live collection reflects document mutations as they happen. A static list retains its original selection, which is often easier to iterate during DOM edits.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q283

**Why prefer textContent for rendering user-provided text?**

Level: Intermediate

<details><summary>Interview answer</summary>

It inserts text rather than parsing markup. Setting innerHTML with unsanitized input can create attacker-controlled elements and execution paths.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q284

**What does innerText consider that textContent doesn't?**

Level: Intermediate

<details><summary>Interview answer</summary>

InnerText reflects rendered text with layout-aware treatment of visibility and line breaks. Reading it can require layout work, whereas textContent reflects node text data.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q285

**How does DocumentFragment help DOM assembly?**

Level: Intermediate

<details><summary>Interview answer</summary>

It groups detached nodes before insertion into a document. Inserting the fragment moves its children, which can simplify building a subtree.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q286

**What happens when appendChild receives an existing node?**

Level: Intermediate

<details><summary>Interview answer</summary>

The node is moved to the destination, not automatically cloned. Clone explicitly if both positions must have distinct nodes.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q287

**What does cloneNode(true) include?**

Level: Intermediate

<details><summary>Interview answer</summary>

It recursively clones descendants and attributes. Event listeners installed with addEventListener and arbitrary expando properties are not generally copied.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q288

**What is DOM event capturing?**

Level: Intermediate

<details><summary>Interview answer</summary>

The capture phase traverses ancestors toward the event target, allowing ancestor handlers registered with capture to observe the event before target processing.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q289

**Which nodes receive a bubbling event?**

Level: Intermediate

<details><summary>Interview answer</summary>

After target processing, bubbling events travel through applicable ancestors. Not every event bubbles; propagation can also be interrupted.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q290

**How do event.target and event.currentTarget differ?**

Level: Intermediate

<details><summary>Interview answer</summary>

Target describes the event target as exposed to the current listener, potentially retargeted through shadow DOM. CurrentTarget is the object executing the listener.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q291

**What does preventDefault do?**

Level: Intermediate

<details><summary>Interview answer</summary>

It asks the browser to cancel the event's default action if cancelable and the listener is allowed to cancel. It doesn't stop propagation.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q292

**What is stopImmediatePropagation used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

It prevents later listeners for that event on the current target as well as further propagation. StopPropagation alone doesn't stop same-target listeners.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q293

**What makes event delegation useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

An ancestor listens once and determines which descendant triggered a relevant event, supporting dynamic lists. Use closest and verify containment; respect nonbubbling and shadow boundaries.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q294

**Why specify passive: true on suitable scroll listeners?**

Level: Intermediate

<details><summary>Interview answer</summary>

It tells the browser the handler won't cancel the event, potentially improving scrolling responsiveness. Calling preventDefault from a passive handler has no effect.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q295

**How can an event listener clean itself up?**

Level: Intermediate

<details><summary>Interview answer</summary>

Use once for a one-time callback, removeEventListener with the original listener and matching capture flag, or an AbortSignal tied to the listener lifecycle.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q296

**What does the composed flag on an event control?**

Level: Advanced

<details><summary>Interview answer</summary>

It determines whether an event is allowed to cross a shadow DOM boundary. Bubbling and composed are separate flags.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q297

**Why might event.composedPath be useful?**

Level: Advanced

<details><summary>Interview answer</summary>

It returns the applicable invocation path including certain shadow-tree nodes, subject to encapsulation. It helps reason about event delegation in component trees.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q298

**How does focusin differ from focus?**

Level: Intermediate

<details><summary>Interview answer</summary>

Focusin bubbles; focus ordinarily does not. A delegated focus listener may use focusin or a capture-phase listener.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q299

**What is CustomEvent designed for?**

Level: Intermediate

<details><summary>Interview answer</summary>

Dispatching application-defined DOM events with optional detail data. Specify bubbling/composed behavior intentionally and avoid exposing sensitive details across boundaries.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q300

**What is MutationObserver used for?**

Level: Intermediate

<details><summary>Interview answer</summary>

Observing selected DOM mutations asynchronously in batches. Disconnect when no longer needed; it isn't a replacement for layout measurements.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q301

**What is ResizeObserver useful for?**

Level: Intermediate

<details><summary>Interview answer</summary>

Responding to observed element size changes. Avoid causing resize feedback loops by repeatedly changing the layout based on the reported dimensions.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q302

**What is IntersectionObserver good at?**

Level: Intermediate

<details><summary>Interview answer</summary>

Asynchronous approximate detection of intersection with a viewport/root, useful for lazy loading or visibility thresholds. It isn't a precise pixel-hit-testing solution.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q303

**What is the role of dataset?**

Level: Intermediate

<details><summary>Interview answer</summary>

It exposes data-* attributes via a DOMStringMap using transformed property names. Values are strings; parse or validate them before numeric or JSON use.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q304

**When should element.classList be preferred over rewriting className?**

Level: Intermediate

<details><summary>Interview answer</summary>

It supports targeted token add/remove/toggle instead of replacing all classes. This reduces accidental loss of classes controlled by other behavior.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q305

**What problem does getBoundingClientRect solve?**

Level: Intermediate

<details><summary>Interview answer</summary>

It gives the element's border-box geometry relative to the viewport, accounting for scrolling and transforms. Measure at a suitable time to avoid layout thrashing.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q306

**What causes forced synchronous layout?**

Level: Advanced

<details><summary>Interview answer</summary>

Reading layout-dependent information after changing style or DOM can force the browser to calculate layout before returning. Batch reads and writes to reduce repeated work.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q307

**Why should modal dialogs manage focus?**

Level: Intermediate

<details><summary>Interview answer</summary>

Keyboard users need a predictable initial focus point, containment when modal, escape behavior and restoration on close. Prefer accessible native dialog behavior where appropriate.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)

---

## Q308

**How do aria-live regions support dynamic updates?**

Level: Intermediate

<details><summary>Interview answer</summary>

They announce relevant textual changes to assistive technologies without moving focus. Use suitable politeness levels and avoid excessively frequent announcements.

</details>

[Back to chapter](#dom-events) · [All topics](../README.md#interview-theory)
