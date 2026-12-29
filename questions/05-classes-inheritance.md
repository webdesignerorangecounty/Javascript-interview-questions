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

**English:** A class declaration defines a constructor and associated prototype methods using specific syntax and strict semantics, built on prototype delegation.

**Hinglish:** Class syntax constructors, methods, inheritance aur private fields organize karti hai; underlying delegation prototype-based hi hai.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q102

**Why must derived constructors call super before accessing this?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Super constructs and initializes the derived instance's this binding. Accessing this before initialization throws ReferenceError.

**Hinglish:** Derived constructor mein super base construction se this initialize karta hai. Usse pehle this access ReferenceError de sakta hai.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q103

**Where are ordinary instance methods stored?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Methods declared in a class body normally reside on the prototype, so instances share the function. Public field functions are initialized individually on each instance.

**Hinglish:** Ordinary instance methods Class.prototype par shared hote hain, har object mein duplicate nahi. Arrow fields usually per-instance function banate hain.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q104

**What is a static method?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A static method is a property of the class constructor, not the instance prototype. It often supplies factory or utility operations related to the class.

**Hinglish:** Static method class constructor par stored hota hai, instance par nahi. Factory aur utility behavior ke liye class name se call karo.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q105

**What makes private fields truly private?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Names beginning with # are lexically scoped private elements enforced by language operations. They aren't ordinary string properties and cannot be reached with obj['#x'].

**Runnable illustration — Private fields inherited methods**

```js
class A {
  #x = 7;
  get() {
    return this.#x;
  }
}
class B extends A {}
return new B().get();
```

**Expected JSON:**

```json
7
```

[Trace and bilingual reasoning](../output-prediction/README.md#o029)

**Hinglish:** #private field lexical class declaration se bound hai; outside code ordinary property names ki tarah access nahi kar sakta.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q106

**Why does a method using #private fail on some proxies?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** The private access checks the actual object's class brand; a proxy wrapping an instance generally lacks the target's private brand. Avoid transparent proxy assumptions for private fields.

**Hinglish:** Private field ka brand check proxy receiver par fail ho sakta hai, kyunki proxy itself original class instance ke private slots nahi rakhta.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q107

**Can a derived class access its parent's private field directly?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** No, a private name is lexically limited to its declaring class. The parent can expose a controlled method to access its private state.

**Hinglish:** Subclass parent ka #private naam directly use nahi kar sakti. Parent ke exposed methods se controlled access lo.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q108

**How do public class fields initialize?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Fields initialize on each instance; a base class initializes them before its constructor body, a derived class after super returns. Initializers execute for each constructed instance.

**Hinglish:** Public field instance ki own property ke roop mein initialize hota hai. Base fields constructor body se pehle; derived fields super return ke baad.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q109

**What is a static initialization block?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It runs during class evaluation and can initialize static state while accessing private static elements. It cannot use await in an ordinary static block.

**Runnable illustration — Static field initialization count**

```js
let n = 0;
class Box {
  static total = ++n;
  value = ++n;
}
const a = new Box(),
  b = new Box();
return [Box.total, a.value, b.value];
```

**Expected JSON:**

```json
[1,2,3]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o030)

**Hinglish:** Static initialization block class definition ke waqt run hota hai. Complex static setup aur private static fields ke liye useful hai.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q110

**How does super.method() choose a method and receiver?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It starts lookup at the prototype of the method's home object but invokes the method with the current this. It is not equivalent to simply calling a method on the parent constructor.

**Runnable illustration — Subclass method receiver**

```js
class A {
  show() {
    return this.label;
  }
}
class B extends A {
  label = 'B';
  show() {
    return super.show() + '!';
  }
}
return new B().show();
```

**Expected JSON:**

```json
"B!"
```

[Trace and bilingual reasoning](../output-prediction/README.md#o031)

**Hinglish:** super.method lookup parent prototype se start karta hai, lekin current this receiver remain karta hai. Method ka home object lookup base decide karta hai.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q111

**What does overriding an inherited method mean?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A subclass's prototype defines the same key; ordinary lookup finds that method first. The method can delegate via super where appropriate.

**Hinglish:** Override mein subclass same name ka method provide karti hai, jisse lookup derived method tak pahunchta hai. super se inherited behavior call kar sakte ho.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q112

**What is composition as an alternative to class inheritance?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Build behavior from collaborating objects or functions instead of relying on a single inheritance tree. It often improves substitutability and limits coupling.

**Hinglish:** Composition behavior ko collaborating objects/functions se assemble karti hai. Inheritance hierarchy ke tight coupling ko reduce kar sakti hai.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q113

**How does instanceof behave across frames?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Default instanceof checks whether the constructor's prototype appears in an object's prototype chain, so cross-realm values may fail checks. Built-in brand checks or explicit interfaces can be better.

**Hinglish:** Do iframes ke Array/Object constructors alag ho sakte hain. instanceof prototype identity test karta hai, isliye cross-realm brand checks prefer karo.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q114

**Why can't a class declaration be used before its initialization?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Its lexical binding is in the temporal dead zone until class evaluation completes. Unlike many function declarations, the class constructor isn't available earlier.

**Hinglish:** Class lexical binding declaration se pehle TDZ mein hoti hai. Definition evaluate hone se pehle class access mat karo.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)

---

## Q115

**What does new.target identify?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Inside construction it identifies the constructor originally targeted by new or Reflect.construct. It is undefined for ordinary calls.

**Hinglish:** new.target construction mein actual constructor identify karta hai; normal function call mein undefined. Base constructor subclass identify kar sakta hai.

</details>

[Back to chapter](#classes-inheritance) · [All topics](../README.md#interview-theory)
