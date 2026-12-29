# Functions Closures

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q049 · What makes functions first-class values?](#q049)
- [Q050 · What is a higher-order function?](#q050)
- [Q051 · What is a pure function?](#q051)
- [Q052 · How does a closure retain a variable?](#q052)
- [Q053 · Why might event listeners accidentally retain large objects?](#q053)
- [Q054 · How does an ordinary function determine this?](#q054)
- [Q055 · Why does extracting a method lose its receiver?](#q055)
- [Q056 · What is lexical this in arrows?](#q056)
- [Q057 · When can't an arrow be called using new?](#q057)
- [Q058 · What does Function.prototype.call do?](#q058)
- [Q059 · What problem does apply solve?](#q059)
- [Q060 · What does bind return?](#q060)
- [Q061 · Why use rest parameters instead of arguments?](#q061)
- [Q062 · When are default parameter expressions evaluated?](#q062)
- [Q063 · Why can a default parameter not read a body declaration?](#q063)
- [Q064 · What is currying versus partial application?](#q064)
- [Q065 · What is composition versus piping?](#q065)
- [Q066 · What makes memoization unsafe for some functions?](#q066)
- [Q067 · What is recursion?](#q067)
- [Q068 · Does JavaScript guarantee deep tail recursion on every engine?](#q068)
- [Q069 · What is an IIFE used for today?](#q069)
- [Q070 · How can a factory provide private state?](#q070)
- [Q071 · What is a reentrant function?](#q071)
- [Q072 · What does Function.length count?](#q072)
- [Q073 · Why can a callback execute later than expected?](#q073)
- [Q074 · What is a function expression?](#q074)
- [Q075 · What is the difference between a closure over a binding and over a value?](#q075)

## Q049

**What makes functions first-class values?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** They can be assigned to bindings, passed as arguments and returned from other functions. A callback is simply a function handed to another operation.

**Hinglish:** Functions ko variable mein rakh sakte ho, argument bana sakte ho aur return bhi. Ye ordinary values ki tarah pass hote hain.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q050

**What is a higher-order function?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It takes one or more functions, returns a function, or both. Array map and a function-wrapper factory are examples.

**Hinglish:** Higher-order function koi function accept karta hai ya function return karta hai. Array.map aur debounce common examples hain.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q051

**What is a pure function?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** For the same inputs, it returns the same result without observable side effects. Reading changing external state or mutating a caller-owned object generally breaks purity.

**Hinglish:** Pure function same input par same output deta hai aur external state mutate nahi karta. Isko independent test aur compose karna aasan hota hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q052

**How does a closure retain a variable?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The created function carries a reference to its lexical environment. When invoked elsewhere, it resolves outer bindings according to where it was defined.

**Runnable illustration — Closure per factory**

```js
function make() {
  let n = 0;
  return () => ++n;
}
const a = make(),
  b = make();
return [a(), a(), b(), a()];
```

**Expected JSON:**

```json
[1,2,1,3]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o034)

**Hinglish:** Closure apne lexical environment ki binding access karta hai, even outer function return ho gaya ho. Counter factory mein private count isi tarah retain hota hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q053

**Why might event listeners accidentally retain large objects?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A listener's closure can reference objects from its defining environment. Remove obsolete listeners and avoid capturing large state unnecessarily.

**Hinglish:** Attached listener closure ke through large objects reachable rakh sakta hai. Component teardown par listener remove ya AbortSignal se cleanup karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q054

**How does an ordinary function determine this?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A plain call, method call, constructor call or explicit call/apply/bind establishes this according to the call form. An arrow function does not create its own this.

**Hinglish:** Ordinary function ka this call-site se decide hota hai: method receiver, call/apply, new ya standalone invocation. Strict standalone call mein this undefined hota hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q055

**Why does extracting a method lose its receiver?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** An assignment such as const run = obj.run keeps the function value, not the property-reference receiver. Later run() follows ordinary standalone call rules.

**Hinglish:** const f = obj.method karne par obj receiver preserve nahi hota. f() standalone call hai; bind ya wrapper se receiver retain kar sakte ho.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q056

**What is lexical this in arrows?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** An arrow resolves this through its surrounding scope. call, apply and bind cannot change that captured this, although bind can prefill arguments.

**Runnable illustration — Arrow call receiver ignored**

```js
const obj = {
  n: 4,
  make() {
    return () => this.n;
  },
};
const fn = obj.make();
return fn.call({ n: 9 });
```

**Expected JSON:**

```json
4
```

[Trace and bilingual reasoning](../output-prediction/README.md#o039)

**Hinglish:** Arrow function apna this create nahi karta; surrounding lexical this capture karta hai. call/bind se arrow ka this change nahi hoga.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q057

**When can't an arrow be called using new?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Arrow functions lack a construct internal method. The attempt throws TypeError; use a constructor function or class for constructible behavior.

**Hinglish:** Arrow constructable nahi hota aur constructor prototype provide nahi karta. new arrow() TypeError dega.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q058

**What does Function.prototype.call do?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It invokes a function immediately using the supplied receiver and individual arguments. It is not a wrapper or delayed execution.

**Hinglish:** fn.call(receiver, a, b) function abhi invoke karta hai aur explicit this/individual arguments deta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q059

**What problem does apply solve?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It invokes a function with an explicit receiver and argument values drawn from an array-like object. Spread syntax is an alternative for iterable argument lists.

**Hinglish:** apply explicit receiver ke saath existing array-like arguments pass karne deta hai. call mein arguments individually dene padte hain.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q060

**What does bind return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A new bound function with a stored target, receiver and initial arguments. Constructor calls on suitable bound functions use construction semantics instead of the bound receiver.

**Runnable illustration — Bound arguments precedence**

```js
function add(a, b) {
  return this.base + a + b;
}
const f = add.bind({ base: 10 }, 2);
const g = f.bind({ base: 99 }, 3);
return [f(4), g()];
```

**Expected JSON:**

```json
[16,15]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o038)

**Hinglish:** bind naya wrapper function return karta hai jo receiver aur optional starting arguments remember karta hai. Original function immediately execute nahi hota.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q061

**Why use rest parameters instead of arguments?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Rest parameters create an actual array of remaining arguments and work in arrows. The arguments object is array-like and ordinary-function scoped.

**Hinglish:** Rest parameter actual array hai aur named parameters ke baad ke arguments leta hai. arguments array-like hai aur arrow ka apna arguments nahi.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q062

**When are default parameter expressions evaluated?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** At each invocation, when that parameter's value is undefined. Evaluation happens left to right, enabling defaults that refer to earlier parameters.

**Runnable illustration — Destructuring lazy default**

```js
let hits = 0;
const { x = ++hits, y = ++hits } = { x: null };
return [x, y, hits];
```

**Expected JSON:**

```json
[null,1,1]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o042)

**Hinglish:** Default expressions har call mein evaluate hoti hain jab corresponding argument undefined hai. Isliye default object har invocation mein fresh ho sakta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q063

**Why can a default parameter not read a body declaration?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Parameter initializers execute in a parameter environment that cannot see declarations in the later function body environment.

**Runnable illustration — Default parameter environment**

```js
const x = 4;
function f(a = x) {
  let x = 8;
  return a;
}
return f();
```

**Expected JSON:**

```json
4
```

[Trace and bilingual reasoning](../output-prediction/README.md#o041)

**Hinglish:** Parameter defaults ka apna evaluation environment function body se pehle hota hai. Body ke local declarations default expression ko visible nahi hote.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q064

**What is currying versus partial application?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Currying converts a multi-argument function into successive single-argument functions. Partial application fixes some arguments of a function; it need not enforce single-argument calls.

**Hinglish:** Currying multi-argument function ko chained single-argument calls mein badalti hai; partial application kuch arguments pehle fix karti hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q065

**What is composition versus piping?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Composition combines functions so each result feeds the next; conventional compose applies right to left while pipe applies left to right. Pick and document one convention.

**Hinglish:** Compose functions right se left apply karta hai; pipe left se right. Har step ka output agle ka input hota hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q066

**What makes memoization unsafe for some functions?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Memoization reuses cached results for equivalent keys. Side effects, changing external state, mutable arguments or unbounded caches can make it incorrect or costly.

**Hinglish:** Memoization tab unsafe hai jab output external state, side effects ya badalne wale objects par depend kare. Cache keys aur eviction soch samajhkar choose karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q067

**What is recursion?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** A function solves a problem using calls on smaller inputs and a base case. Deep recursion may exhaust the call stack; iteration is often preferable for unbounded input.

**Hinglish:** Recursion function ka khud ko smaller subproblem par call karna hai. Base case zaroori hai, warna stack overflow ho sakta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q068

**Does JavaScript guarantee deep tail recursion on every engine?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** No practical cross-engine stack-safety guarantee exists for ordinary application code. Do not rely on universal implementation of proper tail calls; use a loop if stack depth is untrusted.

**Hinglish:** Spec ke proper tail calls har popular engine mein reliably supported nahi. Deep recursion ke liye iterative algorithm ya explicit stack consider karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q069

**What is an IIFE used for today?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It runs a function immediately, introducing a scope for temporary declarations. Modules and block scope make many historical IIFE uses unnecessary.

**Hinglish:** IIFE expression immediately call hota hai, useful temporary scope aur initialization ke liye. Aaj modules block isolation ka alternative bhi dete hain.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q070

**How can a factory provide private state?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Return methods that close over bindings declared inside the factory rather than returning those bindings directly. Each factory call can create independent state.

**Hinglish:** Factory local variable ko closure methods se expose kar sakti hai bina direct field banaye. Har factory call ka state separate hota hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q071

**What is a reentrant function?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It remains correct if called again before an earlier invocation finishes, directly or indirectly. Avoid uncontrolled shared mutable temporary state or explicitly serialize work.

**Hinglish:** Reentrant function ongoing call ke beech dobara safely call ho sakta hai. Shared mutable singleton state callbacks ke through corruption la sakta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q072

**What does Function.length count?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Formal parameters before the first parameter with a default; rest parameters are excluded. It is not proof of how many arguments callers actually supply.

**Runnable illustration — Rest parameter length**

```js
function f(a, b = 2, ...xs) {
  return [f.length, a, b, xs];
}
return f(1, undefined, 3, 4);
```

**Expected JSON:**

```json
[1,1,2,[3,4]]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o040)

**Hinglish:** Function.length pehle default parameter se pehle tak declared parameters count karta hai; rest parameter count nahi hota.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q073

**Why can a callback execute later than expected?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A host or library controls when the callback is called. It may be synchronous, enqueued as a task, scheduled as a microtask or never invoked after cancellation.

**Hinglish:** Callback registration aur execution alag waqt par ho sakte hain, jaise timer ya event. Queue aur current task completion delay decide karte hain.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q074

**What is a function expression?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It creates a function value as part of an expression. A named function expression can refer to its own name internally for recursion without adding an outer declaration.

**Hinglish:** Function expression function value banata hai, jise variable ya argument mein use kar sakte ho. Binding ki initialization declaration expression se alag hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q075

**What is the difference between a closure over a binding and over a value?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Closures normally access the current value of a shared captured binding. Capture another constant or pass a parameter if a snapshot of the value is needed.

**Hinglish:** Closure live binding refer karta hai, snapshot automatically nahi. Snapshot chahiye toh separate immutable local copy create karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)
