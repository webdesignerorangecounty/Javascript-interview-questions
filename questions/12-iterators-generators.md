# Iterators Generators

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q250 · What makes an object iterable?](#q250)
- [Q251 · What fields does iterator.next return?](#q251)
- [Q252 · What does a generator function return?](#q252)
- [Q253 · How can a value be passed into a suspended generator?](#q253)
- [Q254 · How does yield* delegation differ from yielding an iterator itself?](#q254)
- [Q255 · Why does a generator support return()?](#q255)
- [Q256 · What is iterator closing?](#q256)
- [Q257 · Why can generators reduce peak memory?](#q257)
- [Q258 · How do iterator helpers differ from array methods?](#q258)
- [Q259 · What does Iterator.from help with?](#q259)
- [Q260 · What problem do explicit resource management declarations address?](#q260)
- [Q261 · When would DisposableStack be useful?](#q261)
- [Q262 · How does for-await-of deal with sync iterables?](#q262)
- [Q263 · Why do async iterators express backpressure?](#q263)

## Q250

**What makes an object iterable?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It has a callable Symbol.iterator method returning an iterator. Iterable protocols are used by for-of, spread and several collection constructors.

**Why it matters / practical detail:** An iterable exposes a method that creates an iterator, enabling for-of and spread consumption. A plain object is not iterable merely because it has properties.

**Hinglish:** Iterable object Symbol.iterator method provide karta hai jo iterator return karta hai. for-of isi protocol se values consume karta hai.

**Example se samjho:** Iterable Symbol.iterator method se iterator provide karta hai. Plain object mein properties hone ka matlab automatically for-of support nahi.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q251

**What fields does iterator.next return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** An object with value and done, where done is converted to boolean. A done:true result represents completion; callers do not usually consume its value during for-of.

**Why it matters / practical detail:** An iterator's result indicates whether iteration has completed separately from the yielded value, which may itself be undefined. Consumers should check done rather than treating undefined as completion.

**Runnable illustration — Generator receive value**

```js
function* g() {
  const n = yield 2;
  return n * 3;
}
const it = g();
return [it.next(100), it.next(5)];
```

**Expected JSON:**

```json
[{"value":2,"done":false},{"value":15,"done":true}]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o078)

**Hinglish:** next() object deta hai jisme value aur done boolean hota hai. done true exhaustion indicate karta hai; terminal value alag ho sakta hai.

**Example se samjho:** next() result ka done flag completion batata hai. Value undefined legitimate yield ho sakti hai, completion assume mat karo.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q252

**What does a generator function return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Calling a function* returns a suspended generator object. Its next method resumes execution until yield, return or an exception.

**Why it matters / practical detail:** Calling a generator creates an iterator without immediately executing the body through completion. Each next resumes the suspended computation only until the next yield or return.

**Hinglish:** Generator function call iterator/generator object create karta hai, body execution first next par start hoti hai. yield par pause aur resume hota hai.

**Example se samjho:** Generator call iterator banata hai, body poori turant run nahi hoti. next() se suspended execution next yield/return tak aage badhti hai.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q253

**How can a value be passed into a suspended generator?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A next(value) call supplies the value observed as the result of the current yield expression. The first next's input has no suspended yield to receive it.

**Why it matters / practical detail:** After a generator yields, its next argument becomes the result of that suspended yield expression. The first next argument is ignored because no yield has yet suspended execution.

**Runnable illustration — Generator receive value**

```js
function* g() {
  const n = yield 2;
  return n * 3;
}
const it = g();
return [it.next(100), it.next(5)];
```

**Expected JSON:**

```json
[{"value":2,"done":false},{"value":15,"done":true}]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o078)

**Hinglish:** Suspended yield expression ka result next(value) se supply kar sakte ho. First next ka argument generally ignored hota hai because no yield yet.

**Example se samjho:** Pehle next ka argument ignore hota hai kyunki generator abhi yield par suspended nahi. Baad ka next(value) suspended yield expression ka result ban sakta hai.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q254

**How does yield* delegation differ from yielding an iterator itself?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Yield* forwards iteration operations to a delegate and yields its successive values. Ordinary yield returns the iterator object as a single yielded value.

**Why it matters / practical detail:** Yield-star delegates iteration to another iterable, including forwarding relevant generator operations. Yielding the iterator itself produces one value containing that iterator instead of its elements.

**Runnable illustration — Generator delegation result**

```js
function* a() {
  yield 1;
  return 9;
}
function* b() {
  const n = yield* a();
  yield n;
}
return [...b()];
```

**Expected JSON:**

```json
[1,9]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o080)

**Hinglish:** yield* delegated iterator ki values forward karta hai, while yield iterator object ko single value ki tarah emit karta hai.

**Example se samjho:** yield* iterable ke elements delegate karta hai. yield iterator likhoge toh iterator object khud ek value ke roop mein niklega.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q255

**Why does a generator support return()?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It can request completion of a suspended generator, executing applicable finally cleanup. Cleanup may itself yield, so consumers should understand lifecycle semantics.

**Why it matters / practical detail:** Returning from a suspended generator can run finally cleanup and close its iterator state. Custom iterators should define resource cleanup if early consumer termination needs it.

**Hinglish:** generator.return() iteration early close karta hai aur finally cleanup trigger kar sakta hai; finally mein aur yields hon toh behavior inspect karo.

**Example se samjho:** Generator.return se suspended generator close aur finally cleanup run ho sakta hai. Resource-owning custom iterator mein early termination handle karo.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q256

**What is iterator closing?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Several consuming operations call an iterator's return method when ending early, allowing resource cleanup. Implement return for custom iterators owning resources.

**Why it matters / practical detail:** Breaking from a for-of loop can invoke the iterator's return method, allowing cleanup of a file, cursor or other resource. Not every manually written consumption loop automatically performs this protocol.

**Runnable illustration — Iterator close via break**

```js
let closed = false;
function* g() {
  try {
    yield 1;
    yield 2;
  } finally {
    closed = true;
  }
}
for (const n of g()) {
  break;
}
return closed;
```

**Expected JSON:**

```json
true
```

[Trace and bilingual reasoning](../output-prediction/README.md#o079)

**Hinglish:** for-of early break ya certain errors par iterator.return() invoke karke cleanup attempt karta hai. Resource-based iterator ko return implement karna useful hai.

**Example se samjho:** for-of early break par iterator.return cleanup hook call ho sakta hai. Manual next loop mein cleanup automatic assume na karo.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q257

**Why can generators reduce peak memory?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They generate values on demand instead of preallocating an entire collection. Resource retention and repeated work still matter.

**Why it matters / practical detail:** Generating values lazily avoids keeping every item in memory simultaneously, particularly for large computed sequences. A consumer that immediately spreads the generator into an array loses that memory advantage.

**Hinglish:** Generator values lazily one at a time produce karta hai, full result array store nahi karta. Consumer sab collect kare toh memory saving kam ho sakti hai.

**Example se samjho:** Generator lazy values produce karta hai, peak memory kam ho sakti hai. Agar turant spread karke huge array bana diya toh advantage lost.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q258

**How do iterator helpers differ from array methods?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Modern Iterator.prototype helpers operate lazily over iterators rather than eagerly creating arrays. Check runtime support and avoid expecting a consumed iterator to restart.

**Why it matters / practical detail:** Iterator helpers can transform a sequence lazily before consuming it, whereas array methods usually allocate intermediate arrays. Verify runtime support, especially when deploying to older engines.

**Runnable illustration — Iterator laziness**

```js
let visits = 0;
const it = Iterator.from([1, 2, 3]).map((x) => {
  visits++;
  return x * 2;
});
const before = visits,
  v = it.next().value;
return [before, v, visits];
```

**Expected JSON:**

```json
[0,2,1]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o081)

**Hinglish:** Iterator helpers lazy transformations combine karte hain; arrays generally eager result arrays allocate karte hain. Terminal consume operation par values evaluate hoti hain.

**Example se samjho:** Iterator helpers lazy processing kar sakte hain, arrays intermediate arrays bana sakti hain. Feature support target runtime mein check karo.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q259

**What does Iterator.from help with?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It adapts an iterable or iterator into a suitable iterator-helper object in engines implementing the feature. The source can still be single-pass.

**Why it matters / practical detail:** Iterator.from wraps a supported iterable or iterator to expose helper methods consistently. It does not make a non-iterable object automatically iterable without an appropriate protocol.

**Hinglish:** Iterator.from compatible iterator/iterable ko helper methods access wale iterator mein wrap karta hai. Runtime support feature-detect karo.

**Example se samjho:** Iterator.from supported iterable/iterator ko helper-compatible form deta hai. Plain unsupported object ko bina protocol iterable automatically nahi banata.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q260

**What problem do explicit resource management declarations address?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Using and await using provide structured disposal at scope exit for objects implementing disposal protocols. Verify engine support; they do not automatically manage arbitrary resources.

**Why it matters / practical detail:** Explicit resource management ensures disposal on scope exit, including exceptional paths, when the resource implements the relevant disposal protocol. It does not magically close arbitrary objects.

**Hinglish:** using declarations scope exit par registered disposable resources release karne ka structured mechanism hain; cleanup success aur exceptions mein handle hota hai.

**Example se samjho:** using declarations supported disposal protocol wale resources ko scope exit par cleanup karte hain. Har arbitrary object automatically close nahi hota.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q261

**When would DisposableStack be useful?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It registers cleanup actions/resources and disposes in reverse order. It is an explicit resource lifecycle mechanism for supporting runtimes, not an automatic garbage collection replacement.

**Why it matters / practical detail:** A DisposableStack can compose several cleanup actions and release them in reverse acquisition order. This simplifies partial initialization failures when several resources must be managed together.

**Hinglish:** DisposableStack multiple cleanup operations register karke reverse order mein release kar sakta hai. Manual resource acquisition with consistent cleanup useful case hai.

**Example se samjho:** DisposableStack multiple resource cleanup actions collect karke reverse order mein release karta hai. Initialization midway fail ho toh cleanup simplify hota hai.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q262

**How does for-await-of deal with sync iterables?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It can consume both asynchronous and synchronous iterables, adapting sync iteration to asynchronous consumption and awaiting produced values.

**Why it matters / practical detail:** For-await-of adapts synchronous iterators and awaits their yielded values, offering a consistent asynchronous consumption syntax. That extra promise handling can be unnecessary for purely synchronous hot loops.

**Runnable illustration — Async iterator sequence**

```js
async function* g() {
  yield 2;
  yield Promise.resolve(3);
}
const out = [];
for await (const n of g()) out.push(n);
return out;
```

**Expected JSON:**

```json
[2,3]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o082)

**Hinglish:** for-await-of sync iterable ko async iterator-compatible wrapper se consume kar sakta hai, promise-valued entries await hoti hain.

**Example se samjho:** for-await-of sync iterable ko async handling mein adapt karta hai aur values await kar sakta hai. Pure sync hot loop mein normal for-of simpler aur cheaper hai.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q263

**Why do async iterators express backpressure?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The consumer requests another value by calling or awaiting next when ready. A well-designed producer respects that demand instead of buffering unbounded data.

**Why it matters / practical detail:** The consumer requests another async iterator value only when it is ready, allowing a producer to pause naturally if designed for that protocol. A separate buffering producer still requires its own capacity controls.

**Hinglish:** Async iterator consumer next request tab bhejta hai jab ready ho, so producer-consumer pull-based flow express ho sakta hai. Internal buffering still possible hai.

**Example se samjho:** Async iterator consumer next value maangta hai jab ready ho, producer backpressure honor kar sakta hai. Separate buffer producer ki capacity control phir bhi alag hai.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)
