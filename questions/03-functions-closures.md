# Functions Closures

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

### Quick comparison cheat sheet

| Method | Invocation | `this` Binding | Arguments |
|---|---|---|---|
| `fn.call(ctx, a, b)` | Immediate | `ctx` | Comma-separated |
| `fn.apply(ctx, [a, b])` | Immediate | `ctx` | Array / Array-like |
| `fn.bind(ctx, a)` | Returns new fn | Locked to `ctx` | Partially applied |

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

**Why it matters / practical detail:** Treating functions as values enables higher-order utilities, event subscription and dependency injection. A consumer can receive a strategy function without knowing its implementation.

**Hinglish:** Functions ko variable mein rakh sakte ho, argument bana sakte ho aur return bhi. Ye ordinary values ki tarah pass hote hain.

**Example se samjho:** Function ko argument ya return value banane se strategy inject kar sakte ho. Consumer ko sirf callable contract pata hona chahiye, implementation zaroori nahi.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q050

**What is a higher-order function?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It takes one or more functions, returns a function, or both. Array map and a function-wrapper factory are examples.

**Why it matters / practical detail:** Array map is higher order because it accepts a transformation function. A logging wrapper factory is higher order because it returns a function that delegates to another function.

**Hinglish:** Higher-order function koi function accept karta hai ya function return karta hai. Array.map aur debounce common examples hain.

**Example se samjho:** Map callback accept karta hai; wrapper factory naya function return kar sakti hai. Dono higher-order approach ke practical examples hain.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q051

**What is a pure function?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** For the same inputs, it returns the same result without observable side effects. Reading changing external state or mutating a caller-owned object generally breaks purity.

**Why it matters / practical detail:** A pure price calculator can be tested with fixed inputs and no mock global state. A function reading the current time or mutating the supplied cart generally needs a different test strategy.

**Hinglish:** Pure function same input par same output deta hai aur external state mutate nahi karta. Isko independent test aur compose karna aasan hota hai.

**Example se samjho:** Pure price calculator same inputs se reproducible result dega. Current time read karna ya caller cart mutate karna test ko external state par dependent banata hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q052

**How does a closure retain a variable?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The created function carries a reference to its lexical environment. When invoked elsewhere, it resolves outer bindings according to where it was defined.

**Why it matters / practical detail:** A counter factory can return an increment function after the factory has completed; each call to the factory creates a separate captured count binding. This is closure, not copying the count into a property.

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

**Example se samjho:** Counter factory return ho jaaye tab bhi increment function captured count access karta hai. Factory dobara call karne se independent counter binding banti hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q053

**Why might event listeners accidentally retain large objects?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A listener's closure can reference objects from its defining environment. Remove obsolete listeners and avoid capturing large state unnecessarily.

**Why it matters / practical detail:** A detached component may still be retained when a long-lived window listener captures its state. Remove the listener on teardown and avoid storing more data in the closure than it actually needs.

**Hinglish:** Attached listener closure ke through large objects reachable rakh sakta hai. Component teardown par listener remove ya AbortSignal se cleanup karo.

**Example se samjho:** UnMounted widget ka data window listener closure mein reh sakta hai. Teardown par listener remove karo aur capture sirf required state ka rakho.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q054

**How does an ordinary function determine this?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A plain call, method call, constructor call or explicit call/apply/bind establishes this according to the call form. An arrow function does not create its own this.

**Why it matters / practical detail:** Calling obj.method uses obj as the method receiver, while passing method alone to a callback loses that property-reference context. The call site's shape matters more than the function’s original name.

**Hinglish:** Ordinary function ka this call-site se decide hota hai: method receiver, call/apply, new ya standalone invocation. Strict standalone call mein this undefined hota hai.

**Example se samjho:** obj.method() mein obj receiver hai. Method callback ke roop mein pass karne par same function value hoti hai, par receiver context lose ho sakta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q055

**Why does extracting a method lose its receiver?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** An assignment such as const run = obj.run keeps the function value, not the property-reference receiver. Later run() follows ordinary standalone call rules.

**Why it matters / practical detail:** A class instance method passed directly as an event handler can fail when it tries to read this.state. Bind it once or wrap the call in an arrow that calls the method on the instance.

**Hinglish:** const f = obj.method karne par obj receiver preserve nahi hota. f() standalone call hai; bind ya wrapper se receiver retain kar sakte ho.

**Example se samjho:** Instance method ko direct callback pass karne par this.state galat receiver se read ho sakta hai. Bound method ya arrow wrapper se receiver preserve karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q056

**What is lexical this in arrows?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** An arrow resolves this through its surrounding scope. call, apply and bind cannot change that captured this, although bind can prefill arguments.

**Why it matters / practical detail:** An arrow defined inside an instance method can access the surrounding method's receiver when used as a nested callback. That same arrow is unsuitable as an object method that needs a dynamic receiver per call.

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

**Example se samjho:** Instance method ke andar arrow surrounding this use kar sakta hai. Lekin object method jahan receiver har call mein change chahiye, ordinary function better hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q057

**When can't an arrow be called using new?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Arrow functions lack a construct internal method. The attempt throws TypeError; use a constructor function or class for constructible behavior.

**Why it matters / practical detail:** A constructor needs the internal construction behavior to allocate or initialize an instance. Arrow functions omit it, so use a factory returning an object when you prefer arrows instead of trying new on them.

**Hinglish:** Arrow constructable nahi hota aur constructor prototype provide nahi karta. new arrow() TypeError dega.

**Example se samjho:** Arrow function constructor nahi ban sakta. Instance-like object chahiye toh arrow factory se object return karo, new arrow par depend mat karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q058

**What does Function.prototype.call do?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It invokes a function immediately using the supplied receiver and individual arguments. It is not a wrapper or delayed execution.

**Why it matters / practical detail:** Call is useful for borrowing an ordinary method by supplying the intended receiver and arguments directly. It executes immediately, unlike bind which prepares a callable value for later.

**Hinglish:** fn.call(receiver, a, b) function abhi invoke karta hai aur explicit this/individual arguments deta hai.

**Example se samjho:** call se dusre object ke liye method turant invoke kar sakte ho. Agar future invocation ke liye callable chahiye toh bind use hota hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q059

**What problem does apply solve?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It invokes a function with an explicit receiver and argument values drawn from an array-like object. Spread syntax is an alternative for iterable argument lists.

**Why it matters / practical detail:** Apply accepts an array-like argument list, including objects with indexed properties and length, whereas spread needs an iterable. Avoid passing enormous argument collections because engines can impose argument-count limits.

**Hinglish:** apply explicit receiver ke saath existing array-like arguments pass karne deta hai. call mein arguments individually dene padte hain.

**Example se samjho:** apply array-like arguments le sakta hai; spread iterable expect karta hai. Bahut bade collection ko arguments mein spread karna engine limit hit kar sakta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q060

**What does bind return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A new bound function with a stored target, receiver and initial arguments. Constructor calls on suitable bound functions use construction semantics instead of the bound receiver.

**Why it matters / practical detail:** Binding is useful for storing a callback with a stable receiver, for example when registering and later removing a listener. Keep the same bound function reference for removal.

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

**Example se samjho:** Listener register aur remove karte waqt same bound callback reference save rakho. Har baar bind karne se naya function banta hai aur remove match nahi karega.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q061

**Why use rest parameters instead of arguments?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Rest parameters create an actual array of remaining arguments and work in arrows. The arguments object is array-like and ordinary-function scoped.

**Why it matters / practical detail:** Rest parameters can be processed with normal array methods immediately, whereas arguments may require conversion. They also express the function’s intended variadic contract clearly.

**Hinglish:** Rest parameter actual array hai aur named parameters ke baad ke arguments leta hai. arguments array-like hai aur arrow ka apna arguments nahi.

**Example se samjho:** Rest actual array deta hai jisme map/filter turant use kar sakte ho. arguments array-like hai aur arrow ka apna arguments nahi hota.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q062

**When are default parameter expressions evaluated?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** At each invocation, when that parameter's value is undefined. Evaluation happens left to right, enabling defaults that refer to earlier parameters.

**Why it matters / practical detail:** A default can use an earlier supplied parameter, and a function call used as a default runs only when needed. Passing null explicitly is different from omitting the argument.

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

**Example se samjho:** Default parameter earlier argument use kar sakta hai aur default expression sirf undefined hone par run hota hai. Null explicitly pass karna default trigger nahi karta.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q063

**Why can a default parameter not read a body declaration?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Parameter initializers execute in a parameter environment that cannot see declarations in the later function body environment.

**Why it matters / practical detail:** The split environment prevents defaults from accidentally reading a declaration created later inside the function body. Pass configuration explicitly or move dependent logic into the body after initialization.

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

**Example se samjho:** Default expression body ki later declaration nahi dekh sakta. Dependent configuration argument mein do ya calculation body mein initialization ke baad karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q064

**What is currying versus partial application?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Currying converts a multi-argument function into successive single-argument functions. Partial application fixes some arguments of a function; it need not enforce single-argument calls.

**Why it matters / practical detail:** A curried add can produce add(2)(3), while a partial log function might fix a log level yet accept several remaining arguments together. Both can make reusable specialized functions.

**Hinglish:** Currying multi-argument function ko chained single-argument calls mein badalti hai; partial application kuch arguments pehle fix karti hai.

**Example se samjho:** Currying successive single argument calls banata hai; partial function kuch arguments prefill karke baaki ek saath accept kar sakta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q065

**What is composition versus piping?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Composition combines functions so each result feeds the next; conventional compose applies right to left while pipe applies left to right. Pick and document one convention.

**Why it matters / practical detail:** Compose and pipe can model validation, normalization and formatting without nesting calls unreadably. Keep operation order explicit because normalization before validation can produce different results from the reverse.

**Hinglish:** Compose functions right se left apply karta hai; pipe left se right. Har step ka output agle ka input hota hai.

**Example se samjho:** Pipeline mein validation, normalization aur formatting ka sequence clear hota hai. Order important hai, kyunki pehle data normalize karne se validation result badal sakta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q066

**What makes memoization unsafe for some functions?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Memoization reuses cached results for equivalent keys. Side effects, changing external state, mutable arguments or unbounded caches can make it incorrect or costly.

**Why it matters / practical detail:** Caching a response based only on a user ID can return stale data when permissions or time-dependent inputs change. Include all relevant inputs in the key and bound the cache lifetime and size.

**Hinglish:** Memoization tab unsafe hai jab output external state, side effects ya badalne wale objects par depend kare. Cache keys aur eviction soch samajhkar choose karo.

**Example se samjho:** Sirf user ID se cache karne par changed permissions ka stale response aa sakta hai. Relevant inputs key mein rakho aur cache expiry/size limit define karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q067

**What is recursion?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** A function solves a problem using calls on smaller inputs and a base case. Deep recursion may exhaust the call stack; iteration is often preferable for unbounded input.

**Why it matters / practical detail:** Recursive tree traversal is natural because each node delegates to its children, but an unexpectedly deep tree can overflow the stack. An explicit stack keeps control over depth in such cases.

**Hinglish:** Recursion function ka khud ko smaller subproblem par call karna hai. Base case zaroori hai, warna stack overflow ho sakta hai.

**Example se samjho:** Tree traversal recursion se simple lagta hai, par bahut deep tree call stack overflow kar sakta hai. Explicit stack se depth control milta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q068

**Does JavaScript guarantee deep tail recursion on every engine?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** No practical cross-engine stack-safety guarantee exists for ordinary application code. Do not rely on universal implementation of proper tail calls; use a loop if stack depth is untrusted.

**Why it matters / practical detail:** Even tail-position recursion that appears safe by inspection may fail on a JavaScript engine without proper tail-call support. A loop is a more portable implementation for repeated linear steps.

**Hinglish:** Spec ke proper tail calls har popular engine mein reliably supported nahi. Deep recursion ke liye iterative algorithm ya explicit stack consider karo.

**Example se samjho:** Tail position mein call hone se har engine mein stack safe hona guaranteed nahi. Large input ke repeated linear steps ke liye loop portable hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q069

**What is an IIFE used for today?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It runs a function immediately, introducing a scope for temporary declarations. Modules and block scope make many historical IIFE uses unnecessary.

**Why it matters / practical detail:** An IIFE can create a one-off initialization scope in an older classic script. In modern modules, file scope and explicit exports usually make that extra immediately invoked wrapper unnecessary.

**Hinglish:** IIFE expression immediately call hota hai, useful temporary scope aur initialization ke liye. Aaj modules block isolation ka alternative bhi dete hain.

**Example se samjho:** Purane script mein IIFE temporary variables isolate kar sakta tha. Modules ke apne scope aur exports ke saath aksar extra wrapper ki need nahi.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q070

**How can a factory provide private state?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Return methods that close over bindings declared inside the factory rather than returning those bindings directly. Each factory call can create independent state.

**Why it matters / practical detail:** A factory can expose deposit and balance functions while keeping the current total inaccessible as a directly mutable property. Each factory invocation creates its own private total.

**Hinglish:** Factory local variable ko closure methods se expose kar sakti hai bina direct field banaye. Har factory call ka state separate hota hai.

**Example se samjho:** Factory deposit aur balance methods expose kar sakti hai, actual total directly property ke roop mein mutate nahi hota. Har factory call ka state independent hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q071

**What is a reentrant function?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It remains correct if called again before an earlier invocation finishes, directly or indirectly. Avoid uncontrolled shared mutable temporary state or explicitly serialize work.

**Why it matters / practical detail:** A function that stores temporary calculation state globally can be corrupted if a callback re-enters it during calculation. Keep temporaries in local scope or define a deliberate concurrency policy.

**Hinglish:** Reentrant function ongoing call ke beech dobara safely call ho sakta hai. Shared mutable singleton state callbacks ke through corruption la sakta hai.

**Example se samjho:** Global temporary calculation state reentrant callback se overwrite ho sakta hai. Local variables rakho ya overlapping calls ko explicitly coordinate karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q072

**What does Function.length count?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Formal parameters before the first parameter with a default; rest parameters are excluded. It is not proof of how many arguments callers actually supply.

**Why it matters / practical detail:** Function.length is useful as a rough reflection hint, but defaults and rest parameters make it unsuitable for validating every caller's arity. Explicitly validate required values instead.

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

**Example se samjho:** Function.length signature ka limited hint hai; default aur rest ki wajah se actual call argument count nahi batata. Required arguments separately validate karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q073

**Why can a callback execute later than expected?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A host or library controls when the callback is called. It may be synchronous, enqueued as a task, scheduled as a microtask or never invoked after cancellation.

**Why it matters / practical detail:** A callback can sometimes run immediately on a cache hit and later on a cache miss unless the API promises consistent timing. Document timing and cancellation guarantees rather than assuming all callbacks are asynchronous.

**Hinglish:** Callback registration aur execution alag waqt par ho sakte hain, jaise timer ya event. Queue aur current task completion delay decide karte hain.

**Example se samjho:** Cache hit callback abhi, miss callback later ho sakta hai agar API timing consistent na rakhe. Callback synchronous ya async hoga, contract se check karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q074

**What is a function expression?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It creates a function value as part of an expression. A named function expression can refer to its own name internally for recursion without adding an outer declaration.

**Why it matters / practical detail:** A named function expression can recursively refer to its internal name even when an outer variable holding it is reassigned. The internal name also helps stack traces identify the function.

**Hinglish:** Function expression function value banata hai, jise variable ya argument mein use kar sakte ho. Binding ki initialization declaration expression se alag hai.

**Example se samjho:** Named function expression ka internal naam recursion aur stack trace mein helpful hai; outer variable reassign ho jaaye tab bhi function ka internal name available ho sakta hai.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)

---

## Q075

**What is the difference between a closure over a binding and over a value?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Closures normally access the current value of a shared captured binding. Capture another constant or pass a parameter if a snapshot of the value is needed.

**Why it matters / practical detail:** Closures capture bindings rather than freezing their contents; a shared outer counter can change between callback invocations. Capture a fresh per-iteration constant when you need a stable value.

**Hinglish:** Closure live binding refer karta hai, snapshot automatically nahi. Snapshot chahiye toh separate immutable local copy create karo.

**Example se samjho:** Closure outer binding ka updated value dekh sakta hai. Har callback ko fixed snapshot chahiye toh loop mein fresh const binding capture karo.

</details>

[Back to chapter](#functions-closures) · [All topics](../README.md#interview-theory)
