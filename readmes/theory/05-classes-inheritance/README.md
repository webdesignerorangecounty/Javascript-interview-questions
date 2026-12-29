# Classes Inheritance

[All questions](../../../README.md#question-index) · [Original detailed chapter](../../../questions/05-classes-inheritance.md)

## Questions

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

## Answers

### Q101

**What is a class in JavaScript?**

Level: Beginner

**English:** A class declaration defines a constructor and associated prototype methods using specific syntax and strict semantics, built on prototype delegation.

**Hinglish:** Class syntax constructors, methods, inheritance aur private fields organize karti hai; underlying delegation prototype-based hi hai.

### Q102

**Why must derived constructors call super before accessing this?**

Level: Intermediate

**English:** Super constructs and initializes the derived instance's this binding. Accessing this before initialization throws ReferenceError.

**Hinglish:** Derived constructor mein super base construction se this initialize karta hai. Usse pehle this access ReferenceError de sakta hai.

### Q103

**Where are ordinary instance methods stored?**

Level: Intermediate

**English:** Methods declared in a class body normally reside on the prototype, so instances share the function. Public field functions are initialized individually on each instance.

**Hinglish:** Ordinary instance methods Class.prototype par shared hote hain, har object mein duplicate nahi. Arrow fields usually per-instance function banate hain.

### Q104

**What is a static method?**

Level: Intermediate

**English:** A static method is a property of the class constructor, not the instance prototype. It often supplies factory or utility operations related to the class.

**Hinglish:** Static method class constructor par stored hota hai, instance par nahi. Factory aur utility behavior ke liye class name se call karo.

### Q105

**What makes private fields truly private?**

Level: Intermediate

**English:** Names beginning with # are lexically scoped private elements enforced by language operations. They aren't ordinary string properties and cannot be reached with obj['#x'].

**Illustration:** Private fields inherited methods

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

**Expected JSON:** 7

**Hinglish:** #private field lexical class declaration se bound hai; outside code ordinary property names ki tarah access nahi kar sakta.

### Q106

**Why does a method using #private fail on some proxies?**

Level: Advanced

**English:** The private access checks the actual object's class brand; a proxy wrapping an instance generally lacks the target's private brand. Avoid transparent proxy assumptions for private fields.

**Hinglish:** Private field ka brand check proxy receiver par fail ho sakta hai, kyunki proxy itself original class instance ke private slots nahi rakhta.

### Q107

**Can a derived class access its parent's private field directly?**

Level: Intermediate

**English:** No, a private name is lexically limited to its declaring class. The parent can expose a controlled method to access its private state.

**Hinglish:** Subclass parent ka #private naam directly use nahi kar sakti. Parent ke exposed methods se controlled access lo.

### Q108

**How do public class fields initialize?**

Level: Intermediate

**English:** Fields initialize on each instance; a base class initializes them before its constructor body, a derived class after super returns. Initializers execute for each constructed instance.

**Hinglish:** Public field instance ki own property ke roop mein initialize hota hai. Base fields constructor body se pehle; derived fields super return ke baad.

### Q109

**What is a static initialization block?**

Level: Intermediate

**English:** It runs during class evaluation and can initialize static state while accessing private static elements. It cannot use await in an ordinary static block.

**Illustration:** Static field initialization count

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

**Expected JSON:** [1,2,3]

**Hinglish:** Static initialization block class definition ke waqt run hota hai. Complex static setup aur private static fields ke liye useful hai.

### Q110

**How does super.method() choose a method and receiver?**

Level: Advanced

**English:** It starts lookup at the prototype of the method's home object but invokes the method with the current this. It is not equivalent to simply calling a method on the parent constructor.

**Illustration:** Subclass method receiver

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

**Expected JSON:** "B!"

**Hinglish:** super.method lookup parent prototype se start karta hai, lekin current this receiver remain karta hai. Method ka home object lookup base decide karta hai.

### Q111

**What does overriding an inherited method mean?**

Level: Intermediate

**English:** A subclass's prototype defines the same key; ordinary lookup finds that method first. The method can delegate via super where appropriate.

**Hinglish:** Override mein subclass same name ka method provide karti hai, jisse lookup derived method tak pahunchta hai. super se inherited behavior call kar sakte ho.

### Q112

**What is composition as an alternative to class inheritance?**

Level: Intermediate

**English:** Build behavior from collaborating objects or functions instead of relying on a single inheritance tree. It often improves substitutability and limits coupling.

**Hinglish:** Composition behavior ko collaborating objects/functions se assemble karti hai. Inheritance hierarchy ke tight coupling ko reduce kar sakti hai.

### Q113

**How does instanceof behave across frames?**

Level: Advanced

**English:** Default instanceof checks whether the constructor's prototype appears in an object's prototype chain, so cross-realm values may fail checks. Built-in brand checks or explicit interfaces can be better.

**Hinglish:** Do iframes ke Array/Object constructors alag ho sakte hain. instanceof prototype identity test karta hai, isliye cross-realm brand checks prefer karo.

### Q114

**Why can't a class declaration be used before its initialization?**

Level: Intermediate

**English:** Its lexical binding is in the temporal dead zone until class evaluation completes. Unlike many function declarations, the class constructor isn't available earlier.

**Hinglish:** Class lexical binding declaration se pehle TDZ mein hoti hai. Definition evaluate hone se pehle class access mat karo.

### Q115

**What does new.target identify?**

Level: Advanced

**English:** Inside construction it identifies the constructor originally targeted by new or Reflect.construct. It is undefined for ordinary calls.

**Hinglish:** new.target construction mein actual constructor identify karta hai; normal function call mein undefined. Base constructor subclass identify kar sakta hai.
