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

They can be assigned to bindings, passed as arguments and returned from other functions. A callback is simply a function handed to another operation.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q050

**What is a higher-order function?**

Level: Beginner

<details><summary>Interview answer</summary>

It takes one or more functions, returns a function, or both. Array map and a function-wrapper factory are examples.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q051

**What is a pure function?**

Level: Beginner

<details><summary>Interview answer</summary>

For the same inputs, it returns the same result without observable side effects. Reading changing external state or mutating a caller-owned object generally breaks purity.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q052

**How does a closure retain a variable?**

Level: Intermediate

<details><summary>Interview answer</summary>

The created function carries a reference to its lexical environment. When invoked elsewhere, it resolves outer bindings according to where it was defined.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q053

**Why might event listeners accidentally retain large objects?**

Level: Intermediate

<details><summary>Interview answer</summary>

A listener's closure can reference objects from its defining environment. Remove obsolete listeners and avoid capturing large state unnecessarily.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q054

**How does an ordinary function determine this?**

Level: Intermediate

<details><summary>Interview answer</summary>

A plain call, method call, constructor call or explicit call/apply/bind establishes this according to the call form. An arrow function does not create its own this.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q055

**Why does extracting a method lose its receiver?**

Level: Intermediate

<details><summary>Interview answer</summary>

An assignment such as const run = obj.run keeps the function value, not the property-reference receiver. Later run() follows ordinary standalone call rules.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q056

**What is lexical this in arrows?**

Level: Intermediate

<details><summary>Interview answer</summary>

An arrow resolves this through its surrounding scope. call, apply and bind cannot change that captured this, although bind can prefill arguments.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q057

**When can't an arrow be called using new?**

Level: Intermediate

<details><summary>Interview answer</summary>

Arrow functions lack a construct internal method. The attempt throws TypeError; use a constructor function or class for constructible behavior.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q058

**What does Function.prototype.call do?**

Level: Beginner

<details><summary>Interview answer</summary>

It invokes a function immediately using the supplied receiver and individual arguments. It is not a wrapper or delayed execution.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q059

**What problem does apply solve?**

Level: Beginner

<details><summary>Interview answer</summary>

It invokes a function with an explicit receiver and argument values drawn from an array-like object. Spread syntax is an alternative for iterable argument lists.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q060

**What does bind return?**

Level: Intermediate

<details><summary>Interview answer</summary>

A new bound function with a stored target, receiver and initial arguments. Constructor calls on suitable bound functions use construction semantics instead of the bound receiver.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q061

**Why use rest parameters instead of arguments?**

Level: Intermediate

<details><summary>Interview answer</summary>

Rest parameters create an actual array of remaining arguments and work in arrows. The arguments object is array-like and ordinary-function scoped.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q062

**When are default parameter expressions evaluated?**

Level: Intermediate

<details><summary>Interview answer</summary>

At each invocation, when that parameter's value is undefined. Evaluation happens left to right, enabling defaults that refer to earlier parameters.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q063

**Why can a default parameter not read a body declaration?**

Level: Advanced

<details><summary>Interview answer</summary>

Parameter initializers execute in a parameter environment that cannot see declarations in the later function body environment.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q064

**What is currying versus partial application?**

Level: Intermediate

<details><summary>Interview answer</summary>

Currying converts a multi-argument function into successive single-argument functions. Partial application fixes some arguments of a function; it need not enforce single-argument calls.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q065

**What is composition versus piping?**

Level: Intermediate

<details><summary>Interview answer</summary>

Composition combines functions so each result feeds the next; conventional compose applies right to left while pipe applies left to right. Pick and document one convention.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q066

**What makes memoization unsafe for some functions?**

Level: Intermediate

<details><summary>Interview answer</summary>

Memoization reuses cached results for equivalent keys. Side effects, changing external state, mutable arguments or unbounded caches can make it incorrect or costly.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q067

**What is recursion?**

Level: Beginner

<details><summary>Interview answer</summary>

A function solves a problem using calls on smaller inputs and a base case. Deep recursion may exhaust the call stack; iteration is often preferable for unbounded input.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q068

**Does JavaScript guarantee deep tail recursion on every engine?**

Level: Advanced

<details><summary>Interview answer</summary>

No practical cross-engine stack-safety guarantee exists for ordinary application code. Do not rely on universal implementation of proper tail calls; use a loop if stack depth is untrusted.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q069

**What is an IIFE used for today?**

Level: Intermediate

<details><summary>Interview answer</summary>

It runs a function immediately, introducing a scope for temporary declarations. Modules and block scope make many historical IIFE uses unnecessary.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q070

**How can a factory provide private state?**

Level: Intermediate

<details><summary>Interview answer</summary>

Return methods that close over bindings declared inside the factory rather than returning those bindings directly. Each factory call can create independent state.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q071

**What is a reentrant function?**

Level: Advanced

<details><summary>Interview answer</summary>

It remains correct if called again before an earlier invocation finishes, directly or indirectly. Avoid uncontrolled shared mutable temporary state or explicitly serialize work.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q072

**What does Function.length count?**

Level: Intermediate

<details><summary>Interview answer</summary>

Formal parameters before the first parameter with a default; rest parameters are excluded. It is not proof of how many arguments callers actually supply.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q073

**Why can a callback execute later than expected?**

Level: Intermediate

<details><summary>Interview answer</summary>

A host or library controls when the callback is called. It may be synchronous, enqueued as a task, scheduled as a microtask or never invoked after cancellation.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q074

**What is a function expression?**

Level: Intermediate

<details><summary>Interview answer</summary>

It creates a function value as part of an expression. A named function expression can refer to its own name internally for recursion without adding an outer declaration.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q075

**What is the difference between a closure over a binding and over a value?**

Level: Advanced

<details><summary>Interview answer</summary>

Closures normally access the current value of a shared captured binding. Capture another constant or pass a parameter if a snapshot of the value is needed.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)
