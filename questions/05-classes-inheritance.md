# Classes Inheritance

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q101 · What is a class in JavaScript?](#q101)
- [Q102 · Why must derived constructors call super before accessing this?](#q102)
- [Q103 · Where are ordinary instance methods stored?](#q103)
- [Q104 · What is a static method?](#q104)
- [Q105 · What makes private fields truly private?](#q105)
- [Q106 · Why does a method using #private fail on some proxies?](#q106)
- [Q107 · Can a derived class access its parent's private field directly?](#q107)
- [Q108 · How do public class fields initialize?](#q108)
- [Q109 · What is a static initialization block?](#q109)
- [Q110 · How does super.method() choose a method and receiver?](#q110)
- [Q111 · What does overriding an inherited method mean?](#q111)
- [Q112 · What is composition as an alternative to class inheritance?](#q112)
- [Q113 · How does instanceof behave across frames?](#q113)
- [Q114 · Why can't a class declaration be used before its initialization?](#q114)
- [Q115 · What does new.target identify?](#q115)

## Q101

**What is a class in JavaScript?**

Level: Beginner

<details><summary>Interview answer</summary>

A class declaration defines a constructor and associated prototype methods using specific syntax and strict semantics, built on prototype delegation.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q102

**Why must derived constructors call super before accessing this?**

Level: Intermediate

<details><summary>Interview answer</summary>

Super constructs and initializes the derived instance's this binding. Accessing this before initialization throws ReferenceError.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q103

**Where are ordinary instance methods stored?**

Level: Intermediate

<details><summary>Interview answer</summary>

Methods declared in a class body normally reside on the prototype, so instances share the function. Public field functions are initialized individually on each instance.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q104

**What is a static method?**

Level: Intermediate

<details><summary>Interview answer</summary>

A static method is a property of the class constructor, not the instance prototype. It often supplies factory or utility operations related to the class.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q105

**What makes private fields truly private?**

Level: Intermediate

<details><summary>Interview answer</summary>

Names beginning with # are lexically scoped private elements enforced by language operations. They aren't ordinary string properties and cannot be reached with obj['#x'].

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q106

**Why does a method using #private fail on some proxies?**

Level: Advanced

<details><summary>Interview answer</summary>

The private access checks the actual object's class brand; a proxy wrapping an instance generally lacks the target's private brand. Avoid transparent proxy assumptions for private fields.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q107

**Can a derived class access its parent's private field directly?**

Level: Intermediate

<details><summary>Interview answer</summary>

No, a private name is lexically limited to its declaring class. The parent can expose a controlled method to access its private state.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q108

**How do public class fields initialize?**

Level: Intermediate

<details><summary>Interview answer</summary>

Fields initialize on each instance; a base class initializes them before its constructor body, a derived class after super returns. Initializers execute for each constructed instance.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q109

**What is a static initialization block?**

Level: Intermediate

<details><summary>Interview answer</summary>

It runs during class evaluation and can initialize static state while accessing private static elements. It cannot use await in an ordinary static block.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q110

**How does super.method() choose a method and receiver?**

Level: Advanced

<details><summary>Interview answer</summary>

It starts lookup at the prototype of the method's home object but invokes the method with the current this. It is not equivalent to simply calling a method on the parent constructor.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q111

**What does overriding an inherited method mean?**

Level: Intermediate

<details><summary>Interview answer</summary>

A subclass's prototype defines the same key; ordinary lookup finds that method first. The method can delegate via super where appropriate.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q112

**What is composition as an alternative to class inheritance?**

Level: Intermediate

<details><summary>Interview answer</summary>

Build behavior from collaborating objects or functions instead of relying on a single inheritance tree. It often improves substitutability and limits coupling.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q113

**How does instanceof behave across frames?**

Level: Advanced

<details><summary>Interview answer</summary>

Default instanceof checks whether the constructor's prototype appears in an object's prototype chain, so cross-realm values may fail checks. Built-in brand checks or explicit interfaces can be better.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q114

**Why can't a class declaration be used before its initialization?**

Level: Intermediate

<details><summary>Interview answer</summary>

Its lexical binding is in the temporal dead zone until class evaluation completes. Unlike many function declarations, the class constructor isn't available earlier.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q115

**What does new.target identify?**

Level: Advanced

<details><summary>Interview answer</summary>

Inside construction it identifies the constructor originally targeted by new or Reflect.construct. It is undefined for ordinary calls.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)
