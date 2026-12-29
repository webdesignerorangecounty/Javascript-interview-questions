# Language Fundamentals

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

### Quick comparison cheat sheet

| Keyword | Scope | Hoisted | Reassign | Redeclare | TDZ |
|---|---|---|---|---|---|
| `var` | Function / Global | Yes (`undefined`) | Yes | Yes | No |
| `let` | Block | Yes (uninitialized) | Yes | No | Yes |
| `const` | Block | Yes (uninitialized) | No (binding) | No | Yes |

- [Q001 · What distinguishes JavaScript from ECMAScript?](#q001)
- [Q002 · Which values are primitives?](#q002)
- [Q003 · Why is JS dynamically typed?](#q003)
- [Q004 · Why does typeof null return object?](#q004)
- [Q005 · How should you check for an array?](#q005)
- [Q006 · What does typeof a function yield?](#q006)
- [Q007 · Why can a const object still be modified?](#q007)
- [Q008 · What scope does var create?](#q008)
- [Q009 · How does let differ from var in loops?](#q009)
- [Q010 · What is the temporal dead zone?](#q010)
- [Q011 · What happens if you read a var before assignment?](#q011)
- [Q012 · What is declaration instantiation?](#q012)
- [Q013 · When does a ReferenceError differ from a TypeError?](#q013)
- [Q014 · Why can typeof undeclaredName be safe?](#q014)
- [Q015 · What is strict mode useful for?](#q015)
- [Q016 · What becomes of top-level this in a module?](#q016)
- [Q017 · What is ASI and why can return surprise you?](#q017)
- [Q018 · What is a block statement?](#q018)
- [Q019 · Why add braces around switch cases with let?](#q019)
- [Q020 · Is null the same as undefined?](#q020)
- [Q021 · What is passed into a function when you pass an object?](#q021)
- [Q022 · How does optional chaining short-circuit?](#q022)
- [Q023 · When should you use nullish coalescing rather than logical OR?](#q023)
- [Q024 · What is the effect of logical AND on nonboolean operands?](#q024)
- [Q025 · Why do chained comparisons not work like mathematical notation?](#q025)
- [Q026 · What is the difference between lexical environments and the call stack?](#q026)
- [Q027 · What does the comma operator return?](#q027)
- [Q028 · What is the purpose of a labeled break?](#q028)
- [Q029 · Why are template literals more than quoted strings?](#q029)
- [Q030 · What happens when a module binding is imported?](#q030)

## Q001

**What distinguishes JavaScript from ECMAScript?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** ECMAScript is the language specification; JavaScript is an implementation that may also expose host capabilities. DOM and timers belong to host APIs rather than the core specification.

**Why it matters / practical detail:** A server runtime can implement the same lexical syntax and Promise jobs as a browser but have no document object. When debugging compatibility, separate an ECMAScript edition feature from the host API whose availability depends on the platform.

**Hinglish:** ECMAScript language ke rules define karta hai, JavaScript un rules ko implement karti hai. DOM aur setTimeout jaise features browser ya runtime se aate hain.

**Example se samjho:** Browser aur Node dono JavaScript syntax samajhte hain, par document sirf browser host deta hai. Interview mein pehle language feature aur phir runtime support alag check karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q002

**Which values are primitives?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Undefined, null, boolean, number, bigint, string and symbol are primitive values. All remaining language values are objects, including functions; primitive strings are immutable.

**Why it matters / practical detail:** Primitive assignment copies a value, while assigning an object copies its reference value. This difference matters when storing a string in two variables versus storing the same mutable settings object in both.

**Hinglish:** Primitive values undefined, null, boolean, number, bigint, string aur symbol hain. Function bhi object hai; string ko directly mutate nahi kar sakte.

**Example se samjho:** Primitive string ko dusre variable mein assign karne se independently value milti hai, lekin settings object dono bindings se same object ko refer kar sakta hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q003

**Why is JS dynamically typed?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** A binding does not declare a fixed runtime type. It can refer to a number on one assignment and an object on the next; operations inspect runtime value types.

**Why it matters / practical detail:** Dynamic typing does not mean arbitrary operations always succeed: calling a number still fails, while adding a string can coerce another value. Validate values arriving at API boundaries rather than assuming a variable has retained its original type.

**Hinglish:** JS mein variable ka type permanently fix nahi hota. Jaise pehle x mein 5 aur baad mein 'hello' assign kar sakte hain.

**Example se samjho:** Variable ka type runtime par badal sakta hai, lekin number ko function ki tarah call karna valid nahi. API input ki actual type verify karo, naam se guess mat karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q004

**Why does typeof null return object?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It is a retained legacy behavior. Null has its own primitive type in the language; use value === null for a null test.

**Why it matters / practical detail:** A null guard must run before generic object processing; otherwise null can accidentally reach Object.keys and throw. The legacy typeof result is not evidence that null has properties or a prototype.

**Hinglish:** typeof null ka 'object' result purana compatibility behavior hai. Null actually primitive hai; usko check karne ke liye x === null use karo.

**Example se samjho:** Agar generic object check sirf typeof par based hai toh null bhi pass ho jaata hai aur Object.keys fail kar sakta hai. Null ka explicit check pehle rakho.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q005

**How should you check for an array?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Array.isArray(value) checks the array brand and works across realms. instanceof Array can fail when an array originated in another window or iframe.

**Why it matters / practical detail:** An array constructed in an iframe has that iframe’s Array prototype, so comparing it with the current realm’s constructor is unreliable. Array.isArray recognizes the underlying array regardless of which constructor supplied it.

**Hinglish:** Array.isArray(x) actual array ko identify karta hai, doosre iframe se aaye array ko bhi. instanceof Array doosre realm mein fail ho sakta hai.

**Example se samjho:** Iframe ki array ka prototype dusre realm ka hota hai. Current window ke instanceof par depend karne ke bajaye Array.isArray se actual array brand check karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q006

**What does typeof a function yield?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It returns the string function for callable objects. Functions are nevertheless objects and may have own properties and prototypes.

**Why it matters / practical detail:** Callable objects can hold metadata, but that does not turn their properties into lexical variables inside the function. Check callable type before invoking a callback supplied by a consumer.

**Hinglish:** Callable object ke liye typeof 'function' deta hai. Fir bhi function ke properties ho sakte hain, kyunki woh object bhi hai.

**Example se samjho:** Function par custom property rakh sakte ho, par woh function body ki local variable nahi ban jaati. User-supplied callback ko invoke karne se pehle callable hona check karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q007

**Why can a const object still be modified?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Const restricts reassignment of the binding, not mutation of the referenced object. Object.freeze is a separate, shallow protection.

**Why it matters / practical detail:** A constant cart array may still accept push operations because the reference does not change. To implement immutable state, create a new array or object rather than mutating the old one; shallow freeze does not protect nested children.

**Runnable illustration — Freeze shallow mutation**

```js
const a = Object.freeze({ nested: { x: 1 } });
a.nested.x = 9;
return [Object.isFrozen(a), a.nested.x];
```

**Expected JSON:**

```json
[true,9]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o027)

**Hinglish:** const sirf binding ko reassign hone se rokta hai; object ke andar ki property badal sakti hai. Freeze alag operation hai aur shallow hota hai.

**Example se samjho:** Const cart mein push valid hai kyunki binding wahi rehti hai. Immutable update ke liye naya array banao; nested object ko protect karna alag kaam hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q008

**What scope does var create?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** In a function it belongs to the whole function; an ordinary block does not constrain it. At script top level, global environment rules apply, unlike module top level.

**Why it matters / practical detail:** A var declared inside an if in a function remains accessible after that if, potentially exposing a value that was never assigned when the condition is false. Prefer block-scoped declarations when a value belongs only to one branch.

**Hinglish:** var ka scope nearest function ya script global environment hota hai, simple braces ka block nahi. Module mein top-level var module-scoped hai.

**Example se samjho:** If ke andar var bahar bhi dikhta hai, aur branch execute na ho toh undefined reh sakta hai. Sirf branch ki value chahiye toh let ya const use karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q009

**How does let differ from var in loops?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Let scoped to a loop can create a distinct binding per iteration, so callbacks capture individual values. Var has one shared function-scoped binding.

**Why it matters / practical detail:** When scheduling work for multiple rows, capture the per-iteration index with let or pass it into a function explicitly. All callbacks sharing the same var binding otherwise observe its latest value, not a snapshot.

**Runnable illustration — Loop lexical bindings**

```js
const v = [],
  l = [];
for (var i = 0; i < 3; i++) {
  v.push(() => i);
}
for (let j = 0; j < 3; j++) {
  l.push(() => j);
}
return [v.map((f) => f()), l.map((f) => f())];
```

**Expected JSON:**

```json
[[3,3,3],[0,1,2]]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o036)

**Hinglish:** Loop ke har iteration mein let ki nayi binding mil sakti hai, isliye closure sahi iteration value padhta hai. var ek hi binding share karta hai.

**Example se samjho:** Multiple rows ke callback mein let har iteration ka alag index rakhta hai. Var sab callbacks ko same binding deta hai, isliye baad mein last value dikh sakti hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q010

**What is the temporal dead zone?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A lexical binding exists once its scope starts but is inaccessible until its declaration initializes it. Access before initialization throws ReferenceError, even with typeof on that binding.

**Why it matters / practical detail:** The temporal dead zone avoids accidentally observing an uninitialized lexical variable. Move the declaration before its use; changing it to var merely masks the ordering bug rather than fixing it.

**Runnable illustration — TDZ under typeof**

```js
let out;
try {
  {
    out = typeof n;
    let n = 1;
  }
} catch (e) {
  out = e.name;
}
return out;
```

**Expected JSON:**

```json
"ReferenceError"
```

[Trace and bilingual reasoning](../output-prediction/README.md#o123)

**Hinglish:** let aur const block mein declare toh hote hain, lekin initialization se pehle access karoge toh ReferenceError milega. Isi interval ko TDZ kehte hain.

**Example se samjho:** TDZ ka benefit ye hai ki initialization se pehle access turant error deta hai. Declaration ko sahi jagah rakho, var karke actual order bug mat chupao.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q011

**What happens if you read a var before assignment?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The declaration is initialized with undefined before statements execute, but the assignment still occurs where written.

**Why it matters / practical detail:** A developer may mistakenly interpret undefined as an assigned business value, even though the declaration was only initialized by the engine. Keep declarations near real assignments and avoid relying on this legacy behavior.

**Hinglish:** var binding execution se pehle undefined se initialize hoti hai. Assignment se pehle use read karne par undefined milega, assigned value nahi.

**Example se samjho:** Hoisting ke kaaran var ka value pehle undefined ho sakta hai, par matlab ye nahi ki business value intentionally set hui. Assignment ke paas declaration rakhna clear hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q012

**What is declaration instantiation?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The engine establishes bindings before evaluating the corresponding statement sequence. Different declaration forms initialize those bindings at different moments; it is not a source-code rewrite.

**Why it matters / practical detail:** During function declaration instantiation, function declarations and lexical declarations are treated differently from var. That is why a function can be called before its declaration in a normal function body, but an uninitialized let-held function expression cannot.

**Hinglish:** Code evaluate hone se pehle engine declarations ke liye bindings prepare karta hai. Function, var aur lexical declarations ka initialization behavior alag hai.

**Example se samjho:** Engine declaration ko pehle process karta hai, par function declaration aur let mein stored function ka initialization same nahi hota. Isliye dono ko declaration se pehle call karna equivalent nahi.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q013

**When does a ReferenceError differ from a TypeError?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** An unresolved or uninitialized binding causes ReferenceError. Applying an operation to an unsuitable value, such as calling a number, usually causes TypeError.

**Why it matters / practical detail:** If a variable exists but contains undefined, invoking it causes TypeError; if its name cannot be resolved at all, ReferenceError occurs. The error class points to whether the fault is lookup or the attempted operation.

**Hinglish:** Naam resolve nahi hua ya TDZ mein hai toh ReferenceError. Value mil gayi lekin operation invalid hai, jaise null.foo, toh TypeError.

**Example se samjho:** Naam scope mein hi nahi toh ReferenceError, naam mil gaya lekin value callable nahi toh TypeError. Debugging mein ye distinction lookup aur operation problem batati hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q014

**Why can typeof undeclaredName be safe?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The operator returns undefined for a reference that cannot be resolved. It still throws for a lexical declaration in its temporal dead zone.

**Why it matters / practical detail:** Feature detection can use typeof on an optional global, but avoid declaring a local lexical binding with the same name before that test. A local shadowed TDZ is different from a genuinely absent global.

**Runnable illustration — TDZ under typeof**

```js
let out;
try {
  {
    out = typeof n;
    let n = 1;
  }
} catch (e) {
  out = e.name;
}
return out;
```

**Expected JSON:**

```json
"ReferenceError"
```

[Trace and bilingual reasoning](../output-prediction/README.md#o123)

**Hinglish:** Undeclared identifier par typeof usually 'undefined' deta hai, lekin lexical binding TDZ mein ho toh ReferenceError aata hai.

**Example se samjho:** Optional global ko typeof se check kar sakte ho, par same naam ka local let declaration neeche ho toh local TDZ apply hoga. Shadowing ko dhyan mein rakho.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q015

**What is strict mode useful for?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It makes some silent mistakes throw, such as assigning to an undeclared identifier. Modules and class bodies are strict automatically.

**Why it matters / practical detail:** Strict mode makes accidental global writes observable and prevents some unsafe legacy constructs. It does not make the whole program type safe; explicit validation and tests are still necessary.

**Hinglish:** Strict mode silent mistakes ko error mein badal sakta hai aur accidental globals rokta hai. ES modules aur class bodies automatically strict hote hain.

**Example se samjho:** Strict mode accidental global assignment expose karta hai, lekin apne aap TypeScript jaisi type safety nahi deta. Input validation aur tests phir bhi chahiye.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q016

**What becomes of top-level this in a module?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Module top-level this is undefined. Classic scripts have different global-this behavior; don't use top-level this as a portable global object reference.

**Why it matters / practical detail:** A module run in the browser and one run under Node both have undefined top-level this, even though their global objects differ. Use globalThis only when access to the actual host global is intentional.

**Hinglish:** ES module ke top level par this undefined hota hai; classic script ka global this assume mat karo.

**Example se samjho:** Browser module aur Node ESM mein top-level this undefined hai. Host ka global chahiye toh globalThis use karo, module this par depend mat karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q017

**What is ASI and why can return surprise you?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Automatic semicolon insertion can terminate return when a line break follows it. Put the expression on the same line or use an opening parenthesis immediately after return.

**Why it matters / practical detail:** A return followed by a newline and object literal can return undefined; the braces are parsed as a separate statement. Parenthesizing the expression beginning on the return line avoids the ambiguity.

**Hinglish:** ASI kuch jagah semicolon insert karti hai. return ke immediately baad newline ho toh expression return ki jagah undefined mil sakta hai.

**Example se samjho:** Return ke baad newline aur object likhne par function undefined de sakta hai. Return ke same line par opening parenthesis rakho taaki expression usi statement ka part rahe.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q018

**What is a block statement?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Braces group statements and establish lexical scope for let, const and class declarations. They do not by themselves define a separate var scope.

**Why it matters / practical detail:** Block scope makes temporary declarations in conditionals and loops independent of similarly named outer variables. It does not create an object or preserve a block after execution unless a reachable closure retains relevant bindings.

**Hinglish:** Braces ke andar statements ka group block hai. let aur const us block ke bahar accessible nahi hote.

**Example se samjho:** Braces local temporary variable isolate karti hain; block koi separate object nahi. Closure ho toh relevant captured binding baad mein bhi alive reh sakti hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q019

**Why add braces around switch cases with let?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Cases share a single switch lexical scope unless you introduce nested blocks. Repeated lexical names across cases otherwise cause a syntax error.

**Why it matters / practical detail:** Two cases each declaring const message are in one lexical scope unless wrapped in braces. The parser rejects the duplicate regardless of whether the two cases can run on the same invocation.

**Hinglish:** Switch ke cases ek lexical scope share karte hain. Case ke andar braces lagane se let declarations alag scope mein rehti hain aur redeclaration conflict nahi hota.

**Example se samjho:** Do switch cases mein same const name compile-time error de sakta hai, chahe dono case ek baar mein execute na hon. Har case ko curly braces mein wrap karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q020

**Is null the same as undefined?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** No. Undefined often denotes a missing initialization or value; null is an explicit primitive commonly used to represent deliberate absence.

**Why it matters / practical detail:** When serializing JSON, undefined object properties are usually omitted but explicit null is retained. Choose null when an API needs to communicate a deliberate empty value rather than an omitted field.

**Hinglish:** null usually intentionally absent value hai, undefined default missing/uninitialized-style result. Strict equality mein ye alag values hain.

**Example se samjho:** JSON object mein undefined field omit ho sakti hai, null explicitly save hota hai. API mein missing aur deliberately blank data ka farq important hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q021

**What is passed into a function when you pass an object?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** The argument value is copied, which may refer to the same object. Mutating that object is visible to the caller; reassigning the parameter is not.

**Why it matters / practical detail:** A function that changes user.name changes the caller’s object; a function that assigns its parameter to a new object does not rebind the caller’s variable. Avoid surprising mutations by returning new state.

**Runnable illustration — Array reference replacement**

```js
const a = [{ n: 5 }];
const b = [...a];
b[0].n = 8;
b.push({ n: 2 });
return [a[0].n, a.length, b.length];
```

**Expected JSON:**

```json
[8,1,2]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o003)

**Hinglish:** Object ka reference-value copy pass hota hai. Function property badal sakta hai, lekin parameter ko naye object se assign karne par caller ki binding nahi badalti.

**Example se samjho:** Function ke andar user.name change karoge toh caller bhi dekhega. Parameter ko naya object assign karne se caller ki original binding nahi change hoti.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q022

**How does optional chaining short-circuit?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A null or undefined base causes the optional access to yield undefined rather than throw. It does not suppress exceptions from existing getters or arbitrary nested expressions.

**Why it matters / practical detail:** Optional chaining is useful at a genuinely optional boundary, such as an absent profile, but it can conceal a required field missing due to a bad API contract. Check required data explicitly.

**Runnable illustration — Optional chaining side effects**

```js
let n = 0;
const o = null;
const v = o?.[++n];
return [v === undefined, n];
```

**Expected JSON:**

```json
[true,0]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o047)

**Hinglish:** ?. chain mein receiver null ya undefined ho toh evaluation short-circuit karke undefined milta hai. False aur zero par chain rukti nahi.

**Example se samjho:** Profile optional ho toh ?. useful hai. Required API field missing ho toh silent undefined se bug chhup sakta hai, isliye uski explicit validation karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q023

**When should you use nullish coalescing rather than logical OR?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Use ?? when only null and undefined mean missing. Logical OR also replaces falsy values such as zero, false and an empty string.

**Why it matters / practical detail:** A configured timeout of zero or an explicitly disabled boolean should not be replaced with defaults. Nullish coalescing preserves these intentionally supplied values and defaults only genuine absence.

**Runnable illustration — Short-circuit with truthy data**

```js
return [0 || 8, 0 ?? 8, 'ok' && 6, false && 6];
```

**Expected JSON:**

```json
[8,0,6,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o046)

**Hinglish:** ?? sirf null aur undefined ko fallback karta hai, jabki logical OR zero, false aur empty string ko bhi replace karta hai.

**Example se samjho:** Timeout 0 ya enabled false valid configuration ho sakti hai. ?? inhe preserve karta hai, OR inko falsy samajhkar default laga dega.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q024

**What is the effect of logical AND on nonboolean operands?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns the first falsy operand, or the final operand if none is falsy. It short-circuits and does not necessarily return a boolean.

**Why it matters / practical detail:** A conditional rendering expression like count && component can evaluate to numeric zero rather than false. Convert to a boolean when the surrounding API expects a boolean condition.

**Runnable illustration — Short-circuit with truthy data**

```js
return [0 || 8, 0 ?? 8, 'ok' && 6, false && 6];
```

**Expected JSON:**

```json
[8,0,6,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o046)

**Hinglish:** AND pehli falsy value return karta hai, ya agar sab truthy hain toh aakhri operand. Result hamesha boolean nahi hota.

**Example se samjho:** Count zero ho toh count && component ka result zero ho sakta hai. Jahan strict boolean chahiye wahan count > 0 ya Boolean(count) karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q025

**Why do chained comparisons not work like mathematical notation?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The first comparison produces a boolean that participates in the next comparison. Use two comparisons joined with && to express a bounded range.

**Why it matters / practical detail:** For a range check, evaluate the lower and upper bounds independently to avoid coercing the first result into a number. This is especially important in form validation.

**Hinglish:** 1 < 2 < 3 mein pehla comparison boolean deta hai aur agla comparison us boolean ko number bana sakta hai. Range ke liye dono comparisons explicitly likho.

**Example se samjho:** JavaScript mein pehle comparison ka true/false next comparison mein number ban sakta hai. Range check ko lower aur upper condition ke saath && mein likho.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q026

**What is the difference between lexical environments and the call stack?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Lexical environments hold bindings and outer references; stack frames represent active calls. An escaped closure may keep an environment alive after its creating call returns.

**Why it matters / practical detail:** A completed function call is removed from the active stack, yet a returned callback can still resolve captured variables because its environment is reachable. This separates execution lifetime from reachability.

**Hinglish:** Lexical environment bindings aur outer references rakhta hai; call stack active function calls rakhta hai. Closure call khatam hone ke baad bhi environment retain kar sakta hai.

**Example se samjho:** Function return hone par call stack frame hat jaata hai, par returned callback ke through captured lexical environment accessible reh sakta hai. Dono ki lifetime same nahi.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q027

**What does the comma operator return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It evaluates expressions from left to right and returns the final expression's value. Earlier expressions may have side effects; distinguish it from comma syntax in declarations and argument lists.

**Why it matters / practical detail:** Comma expressions can update multiple loop counters while returning only the last value; in ordinary code, separate statements usually make their effects easier to review.

**Hinglish:** Comma operator operands ko left se right evaluate karta hai aur last expression ka value return karta hai.

**Example se samjho:** Comma operator loop update mein do effects kar sakta hai par final expression return karta hai. Business code mein separate statements zyada readable rehte hain.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q028

**What is the purpose of a labeled break?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It exits the statement with that label, useful when escaping nested loops. Prefer a helper function or clear loop conditions when labels become hard to follow.

**Why it matters / practical detail:** A labeled break can exit an outer loop immediately after locating a target in nested rows and columns. Extracting that search into a function with return often communicates the same intent more clearly.

**Hinglish:** Label ke saath break nested loops se specified labeled statement ke bahar exit kar sakta hai; normal break nearest loop/switch se nikalta hai.

**Example se samjho:** Nested table search mein labeled break outer loop se nikal sakta hai. Aksar helper function aur early return se wahi kaam zyada clear ho jaata hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q029

**Why are template literals more than quoted strings?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** They permit interpolation and multiline source. Tagged templates also pass literal string segments and evaluated substitutions separately to a tag function.

**Why it matters / practical detail:** Tagged templates let a library inspect segments and values separately, for example to construct safe parameterized output. Ordinary interpolation alone does not sanitize HTML or SQL.

**Hinglish:** Template literal backticks mein interpolation, multiline text aur tagged templates support karta hai. Expression ko interpolation syntax mein directly evaluate kar sakte ho.

**Example se samjho:** Tag function raw segments aur substitution values alag receive karta hai. Simple template interpolation ko HTML escaping ya SQL parameterization samajhna galat hoga.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q030

**What happens when a module binding is imported?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It becomes a read-only view of the exporting module's live binding, not a simple snapshot. The importer cannot assign to the imported name.

**Why it matters / practical detail:** If the exporting module increments a let counter, importers observe the changed counter on subsequent reads. If they destructure an object property separately, that local value may instead be a snapshot.

**Hinglish:** Import binding exporter ki live binding ko refer karti hai. Importer us naam ko reassign nahi kar sakta, lekin exporter ka update dekh sakta hai.

**Example se samjho:** Exported let binding update ho toh import se latest value read hoti hai. Object property ko alag variable mein destructure karna alag baat hai, woh snapshot ho sakta hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)
