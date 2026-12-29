# Language Fundamentals

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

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

**Hinglish:** ECMAScript language ke rules define karta hai, JavaScript un rules ko implement karti hai. DOM aur setTimeout jaise features browser ya runtime se aate hain.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q002

**Which values are primitives?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Undefined, null, boolean, number, bigint, string and symbol are primitive values. All remaining language values are objects, including functions; primitive strings are immutable.

**Hinglish:** Primitive values undefined, null, boolean, number, bigint, string aur symbol hain. Function bhi object hai; string ko directly mutate nahi kar sakte.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q003

**Why is JS dynamically typed?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** A binding does not declare a fixed runtime type. It can refer to a number on one assignment and an object on the next; operations inspect runtime value types.

**Hinglish:** JS mein variable ka type permanently fix nahi hota. Jaise pehle x mein 5 aur baad mein 'hello' assign kar sakte hain.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q004

**Why does typeof null return object?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It is a retained legacy behavior. Null has its own primitive type in the language; use value === null for a null test.

**Hinglish:** typeof null ka 'object' result purana compatibility behavior hai. Null actually primitive hai; usko check karne ke liye x === null use karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q005

**How should you check for an array?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Array.isArray(value) checks the array brand and works across realms. instanceof Array can fail when an array originated in another window or iframe.

**Hinglish:** Array.isArray(x) actual array ko identify karta hai, doosre iframe se aaye array ko bhi. instanceof Array doosre realm mein fail ho sakta hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q006

**What does typeof a function yield?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It returns the string function for callable objects. Functions are nevertheless objects and may have own properties and prototypes.

**Hinglish:** Callable object ke liye typeof 'function' deta hai. Fir bhi function ke properties ho sakte hain, kyunki woh object bhi hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q007

**Why can a const object still be modified?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Const restricts reassignment of the binding, not mutation of the referenced object. Object.freeze is a separate, shallow protection.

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

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q008

**What scope does var create?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** In a function it belongs to the whole function; an ordinary block does not constrain it. At script top level, global environment rules apply, unlike module top level.

**Hinglish:** var ka scope nearest function ya script global environment hota hai, simple braces ka block nahi. Module mein top-level var module-scoped hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q009

**How does let differ from var in loops?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Let scoped to a loop can create a distinct binding per iteration, so callbacks capture individual values. Var has one shared function-scoped binding.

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

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q010

**What is the temporal dead zone?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A lexical binding exists once its scope starts but is inaccessible until its declaration initializes it. Access before initialization throws ReferenceError, even with typeof on that binding.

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

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q011

**What happens if you read a var before assignment?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The declaration is initialized with undefined before statements execute, but the assignment still occurs where written.

**Hinglish:** var binding execution se pehle undefined se initialize hoti hai. Assignment se pehle use read karne par undefined milega, assigned value nahi.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q012

**What is declaration instantiation?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The engine establishes bindings before evaluating the corresponding statement sequence. Different declaration forms initialize those bindings at different moments; it is not a source-code rewrite.

**Hinglish:** Code evaluate hone se pehle engine declarations ke liye bindings prepare karta hai. Function, var aur lexical declarations ka initialization behavior alag hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q013

**When does a ReferenceError differ from a TypeError?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** An unresolved or uninitialized binding causes ReferenceError. Applying an operation to an unsuitable value, such as calling a number, usually causes TypeError.

**Hinglish:** Naam resolve nahi hua ya TDZ mein hai toh ReferenceError. Value mil gayi lekin operation invalid hai, jaise null.foo, toh TypeError.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q014

**Why can typeof undeclaredName be safe?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The operator returns undefined for a reference that cannot be resolved. It still throws for a lexical declaration in its temporal dead zone.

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

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q015

**What is strict mode useful for?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** It makes some silent mistakes throw, such as assigning to an undeclared identifier. Modules and class bodies are strict automatically.

**Hinglish:** Strict mode silent mistakes ko error mein badal sakta hai aur accidental globals rokta hai. ES modules aur class bodies automatically strict hote hain.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q016

**What becomes of top-level this in a module?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Module top-level this is undefined. Classic scripts have different global-this behavior; don't use top-level this as a portable global object reference.

**Hinglish:** ES module ke top level par this undefined hota hai; classic script ka global this assume mat karo.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q017

**What is ASI and why can return surprise you?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Automatic semicolon insertion can terminate return when a line break follows it. Put the expression on the same line or use an opening parenthesis immediately after return.

**Hinglish:** ASI kuch jagah semicolon insert karti hai. return ke immediately baad newline ho toh expression return ki jagah undefined mil sakta hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q018

**What is a block statement?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Braces group statements and establish lexical scope for let, const and class declarations. They do not by themselves define a separate var scope.

**Hinglish:** Braces ke andar statements ka group block hai. let aur const us block ke bahar accessible nahi hote.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q019

**Why add braces around switch cases with let?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Cases share a single switch lexical scope unless you introduce nested blocks. Repeated lexical names across cases otherwise cause a syntax error.

**Hinglish:** Switch ke cases ek lexical scope share karte hain. Case ke andar braces lagane se let declarations alag scope mein rehti hain aur redeclaration conflict nahi hota.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q020

**Is null the same as undefined?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** No. Undefined often denotes a missing initialization or value; null is an explicit primitive commonly used to represent deliberate absence.

**Hinglish:** null usually intentionally absent value hai, undefined default missing/uninitialized-style result. Strict equality mein ye alag values hain.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q021

**What is passed into a function when you pass an object?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** The argument value is copied, which may refer to the same object. Mutating that object is visible to the caller; reassigning the parameter is not.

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

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q022

**How does optional chaining short-circuit?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A null or undefined base causes the optional access to yield undefined rather than throw. It does not suppress exceptions from existing getters or arbitrary nested expressions.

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

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q023

**When should you use nullish coalescing rather than logical OR?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Use ?? when only null and undefined mean missing. Logical OR also replaces falsy values such as zero, false and an empty string.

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

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q024

**What is the effect of logical AND on nonboolean operands?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It returns the first falsy operand, or the final operand if none is falsy. It short-circuits and does not necessarily return a boolean.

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

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q025

**Why do chained comparisons not work like mathematical notation?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The first comparison produces a boolean that participates in the next comparison. Use two comparisons joined with && to express a bounded range.

**Hinglish:** 1 < 2 < 3 mein pehla comparison boolean deta hai aur agla comparison us boolean ko number bana sakta hai. Range ke liye dono comparisons explicitly likho.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q026

**What is the difference between lexical environments and the call stack?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Lexical environments hold bindings and outer references; stack frames represent active calls. An escaped closure may keep an environment alive after its creating call returns.

**Hinglish:** Lexical environment bindings aur outer references rakhta hai; call stack active function calls rakhta hai. Closure call khatam hone ke baad bhi environment retain kar sakta hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q027

**What does the comma operator return?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It evaluates expressions from left to right and returns the final expression's value. Earlier expressions may have side effects; distinguish it from comma syntax in declarations and argument lists.

**Hinglish:** Comma operator operands ko left se right evaluate karta hai aur last expression ka value return karta hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q028

**What is the purpose of a labeled break?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It exits the statement with that label, useful when escaping nested loops. Prefer a helper function or clear loop conditions when labels become hard to follow.

**Hinglish:** Label ke saath break nested loops se specified labeled statement ke bahar exit kar sakta hai; normal break nearest loop/switch se nikalta hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q029

**Why are template literals more than quoted strings?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** They permit interpolation and multiline source. Tagged templates also pass literal string segments and evaluated substitutions separately to a tag function.

**Hinglish:** Template literal backticks mein interpolation, multiline text aur tagged templates support karta hai. Expression ko interpolation syntax mein directly evaluate kar sakte ho.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q030

**What happens when a module binding is imported?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It becomes a read-only view of the exporting module's live binding, not a simple snapshot. The importer cannot assign to the imported name.

**Hinglish:** Import binding exporter ki live binding ko refer karti hai. Importer us naam ko reassign nahi kar sakta, lekin exporter ka update dekh sakta hai.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)
