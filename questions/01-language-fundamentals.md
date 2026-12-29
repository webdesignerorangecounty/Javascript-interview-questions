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

ECMAScript is the language specification; JavaScript is an implementation that may also expose host capabilities. DOM and timers belong to host APIs rather than the core specification.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q002

**Which values are primitives?**

Level: Beginner

<details><summary>Interview answer</summary>

Undefined, null, boolean, number, bigint, string and symbol are primitive values. All remaining language values are objects, including functions; primitive strings are immutable.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q003

**Why is JS dynamically typed?**

Level: Beginner

<details><summary>Interview answer</summary>

A binding does not declare a fixed runtime type. It can refer to a number on one assignment and an object on the next; operations inspect runtime value types.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q004

**Why does typeof null return object?**

Level: Beginner

<details><summary>Interview answer</summary>

It is a retained legacy behavior. Null has its own primitive type in the language; use value === null for a null test.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q005

**How should you check for an array?**

Level: Beginner

<details><summary>Interview answer</summary>

Array.isArray(value) checks the array brand and works across realms. instanceof Array can fail when an array originated in another window or iframe.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q006

**What does typeof a function yield?**

Level: Beginner

<details><summary>Interview answer</summary>

It returns the string function for callable objects. Functions are nevertheless objects and may have own properties and prototypes.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q007

**Why can a const object still be modified?**

Level: Beginner

<details><summary>Interview answer</summary>

Const restricts reassignment of the binding, not mutation of the referenced object. Object.freeze is a separate, shallow protection.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q008

**What scope does var create?**

Level: Beginner

<details><summary>Interview answer</summary>

In a function it belongs to the whole function; an ordinary block does not constrain it. At script top level, global environment rules apply, unlike module top level.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q009

**How does let differ from var in loops?**

Level: Beginner

<details><summary>Interview answer</summary>

Let scoped to a loop can create a distinct binding per iteration, so callbacks capture individual values. Var has one shared function-scoped binding.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q010

**What is the temporal dead zone?**

Level: Intermediate

<details><summary>Interview answer</summary>

A lexical binding exists once its scope starts but is inaccessible until its declaration initializes it. Access before initialization throws ReferenceError, even with typeof on that binding.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q011

**What happens if you read a var before assignment?**

Level: Intermediate

<details><summary>Interview answer</summary>

The declaration is initialized with undefined before statements execute, but the assignment still occurs where written.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q012

**What is declaration instantiation?**

Level: Intermediate

<details><summary>Interview answer</summary>

The engine establishes bindings before evaluating the corresponding statement sequence. Different declaration forms initialize those bindings at different moments; it is not a source-code rewrite.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q013

**When does a ReferenceError differ from a TypeError?**

Level: Beginner

<details><summary>Interview answer</summary>

An unresolved or uninitialized binding causes ReferenceError. Applying an operation to an unsuitable value, such as calling a number, usually causes TypeError.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q014

**Why can typeof undeclaredName be safe?**

Level: Intermediate

<details><summary>Interview answer</summary>

The operator returns undefined for a reference that cannot be resolved. It still throws for a lexical declaration in its temporal dead zone.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q015

**What is strict mode useful for?**

Level: Beginner

<details><summary>Interview answer</summary>

It makes some silent mistakes throw, such as assigning to an undeclared identifier. Modules and class bodies are strict automatically.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q016

**What becomes of top-level this in a module?**

Level: Intermediate

<details><summary>Interview answer</summary>

Module top-level this is undefined. Classic scripts have different global-this behavior; don't use top-level this as a portable global object reference.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q017

**What is ASI and why can return surprise you?**

Level: Intermediate

<details><summary>Interview answer</summary>

Automatic semicolon insertion can terminate return when a line break follows it. Put the expression on the same line or use an opening parenthesis immediately after return.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q018

**What is a block statement?**

Level: Beginner

<details><summary>Interview answer</summary>

Braces group statements and establish lexical scope for let, const and class declarations. They do not by themselves define a separate var scope.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q019

**Why add braces around switch cases with let?**

Level: Intermediate

<details><summary>Interview answer</summary>

Cases share a single switch lexical scope unless you introduce nested blocks. Repeated lexical names across cases otherwise cause a syntax error.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q020

**Is null the same as undefined?**

Level: Beginner

<details><summary>Interview answer</summary>

No. Undefined often denotes a missing initialization or value; null is an explicit primitive commonly used to represent deliberate absence.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q021

**What is passed into a function when you pass an object?**

Level: Beginner

<details><summary>Interview answer</summary>

The argument value is copied, which may refer to the same object. Mutating that object is visible to the caller; reassigning the parameter is not.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q022

**How does optional chaining short-circuit?**

Level: Intermediate

<details><summary>Interview answer</summary>

A null or undefined base causes the optional access to yield undefined rather than throw. It does not suppress exceptions from existing getters or arbitrary nested expressions.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q023

**When should you use nullish coalescing rather than logical OR?**

Level: Intermediate

<details><summary>Interview answer</summary>

Use ?? when only null and undefined mean missing. Logical OR also replaces falsy values such as zero, false and an empty string.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q024

**What is the effect of logical AND on nonboolean operands?**

Level: Intermediate

<details><summary>Interview answer</summary>

It returns the first falsy operand, or the final operand if none is falsy. It short-circuits and does not necessarily return a boolean.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q025

**Why do chained comparisons not work like mathematical notation?**

Level: Intermediate

<details><summary>Interview answer</summary>

The first comparison produces a boolean that participates in the next comparison. Use two comparisons joined with && to express a bounded range.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q026

**What is the difference between lexical environments and the call stack?**

Level: Advanced

<details><summary>Interview answer</summary>

Lexical environments hold bindings and outer references; stack frames represent active calls. An escaped closure may keep an environment alive after its creating call returns.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q027

**What does the comma operator return?**

Level: Intermediate

<details><summary>Interview answer</summary>

It evaluates expressions from left to right and returns the final expression's value. Earlier expressions may have side effects; distinguish it from comma syntax in declarations and argument lists.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q028

**What is the purpose of a labeled break?**

Level: Intermediate

<details><summary>Interview answer</summary>

It exits the statement with that label, useful when escaping nested loops. Prefer a helper function or clear loop conditions when labels become hard to follow.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q029

**Why are template literals more than quoted strings?**

Level: Beginner

<details><summary>Interview answer</summary>

They permit interpolation and multiline source. Tagged templates also pass literal string segments and evaluated substitutions separately to a tag function.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)

---

## Q030

**What happens when a module binding is imported?**

Level: Advanced

<details><summary>Interview answer</summary>

It becomes a read-only view of the exporting module's live binding, not a simple snapshot. The importer cannot assign to the imported name.

</details>

[Back to chapter](#language-fundamentals) · [All topics](../README.md#interview-theory)
