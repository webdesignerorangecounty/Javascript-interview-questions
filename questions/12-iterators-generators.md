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

It has a callable Symbol.iterator method returning an iterator. Iterable protocols are used by for-of, spread and several collection constructors.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q251

**What fields does iterator.next return?**

Level: Intermediate

<details><summary>Interview answer</summary>

An object with value and done, where done is converted to boolean. A done:true result represents completion; callers do not usually consume its value during for-of.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q252

**What does a generator function return?**

Level: Intermediate

<details><summary>Interview answer</summary>

Calling a function* returns a suspended generator object. Its next method resumes execution until yield, return or an exception.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q253

**How can a value be passed into a suspended generator?**

Level: Intermediate

<details><summary>Interview answer</summary>

A next(value) call supplies the value observed as the result of the current yield expression. The first next's input has no suspended yield to receive it.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q254

**How does yield* delegation differ from yielding an iterator itself?**

Level: Advanced

<details><summary>Interview answer</summary>

Yield* forwards iteration operations to a delegate and yields its successive values. Ordinary yield returns the iterator object as a single yielded value.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q255

**Why does a generator support return()?**

Level: Intermediate

<details><summary>Interview answer</summary>

It can request completion of a suspended generator, executing applicable finally cleanup. Cleanup may itself yield, so consumers should understand lifecycle semantics.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q256

**What is iterator closing?**

Level: Advanced

<details><summary>Interview answer</summary>

Several consuming operations call an iterator's return method when ending early, allowing resource cleanup. Implement return for custom iterators owning resources.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q257

**Why can generators reduce peak memory?**

Level: Intermediate

<details><summary>Interview answer</summary>

They generate values on demand instead of preallocating an entire collection. Resource retention and repeated work still matter.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q258

**How do iterator helpers differ from array methods?**

Level: Advanced

<details><summary>Interview answer</summary>

Modern Iterator.prototype helpers operate lazily over iterators rather than eagerly creating arrays. Check runtime support and avoid expecting a consumed iterator to restart.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q259

**What does Iterator.from help with?**

Level: Intermediate

<details><summary>Interview answer</summary>

It adapts an iterable or iterator into a suitable iterator-helper object in engines implementing the feature. The source can still be single-pass.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q260

**What problem do explicit resource management declarations address?**

Level: Advanced

<details><summary>Interview answer</summary>

Using and await using provide structured disposal at scope exit for objects implementing disposal protocols. Verify engine support; they do not automatically manage arbitrary resources.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q261

**When would DisposableStack be useful?**

Level: Advanced

<details><summary>Interview answer</summary>

It registers cleanup actions/resources and disposes in reverse order. It is an explicit resource lifecycle mechanism for supporting runtimes, not an automatic garbage collection replacement.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q262

**How does for-await-of deal with sync iterables?**

Level: Intermediate

<details><summary>Interview answer</summary>

It can consume both asynchronous and synchronous iterables, adapting sync iteration to asynchronous consumption and awaiting produced values.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)

---

## Q263

**Why do async iterators express backpressure?**

Level: Advanced

<details><summary>Interview answer</summary>

The consumer requests another value by calling or awaiting next when ready. A well-designed producer respects that demand instead of buffering unbounded data.

</details>

[Back to chapter](#iterators-generators) · [All topics](../README.md#interview-theory)
