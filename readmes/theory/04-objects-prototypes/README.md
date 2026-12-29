# Objects Prototypes

[All questions](../../../README.md#question-index) · [Original detailed chapter](../../../questions/04-objects-prototypes.md)

## Questions

- [Q076 · How can an object be created without Object.prototype?](#q076)

- [Q077 · How does prototype delegation resolve a property?](#q077)

- [Q078 · What is the distinction between constructor.prototype and an instance prototype?](#q078)

- [Q079 · How do you test whether a key is an own property?](#q079)

- [Q080 · How does the in operator differ from Object.hasOwn?](#q080)

- [Q081 · What is a data property descriptor?](#q081)

- [Q082 · What is an accessor property?](#q082)

- [Q083 · How does Object.defineProperty initialize omitted flags?](#q083)

- [Q084 · What does Object.preventExtensions prevent?](#q084)

- [Q085 · How does Object.seal differ from freeze?](#q085)

- [Q086 · Why is Object.freeze shallow?](#q086)

- [Q087 · What is prototype pollution?](#q087)

- [Q088 · What does Object.assign copy?](#q088)

- [Q089 · How does object spread differ from Object.assign?](#q089)

- [Q090 · Why can JSON serialization fail as a cloning technique?](#q090)

- [Q091 · What can structuredClone preserve?](#q091)

- [Q092 · What does transferring an ArrayBuffer do?](#q092)

- [Q093 · What key order does Object.keys follow?](#q093)

- [Q094 · How can you list own symbol keys?](#q094)

- [Q095 · Why is for-in usually wrong for array values?](#q095)

- [Q096 · When should you prefer Map over plain objects?](#q096)

- [Q097 · How does a Proxy intercept operations?](#q097)

- [Q098 · What does Reflect.get's receiver argument matter for?](#q098)

- [Q099 · What is revocable proxy useful for?](#q099)

- [Q100 · What is private ownership using a WeakMap?](#q100)

## Answers

### Q076

**How can an object be created without Object.prototype?**

Level: Beginner

**English:** Object.create(null) makes an object with null prototype, so inherited methods such as toString are absent. Use Object.hasOwn for property membership.

**Hinglish:** Object.create(null) prototype-less dictionary banata hai. Isme inherited toString ya hasOwnProperty nahi, so Object.hasOwn use karo.

### Q077

**How does prototype delegation resolve a property?**

Level: Intermediate

**English:** Lookup tries the object's own property, then walks the prototype links until it finds a matching descriptor or reaches null.

**Concept diagram**

```text
Lookup obj.key
  obj (own properties) --miss--> prototype
       --miss--> prototype of prototype --miss--> null
       First matching descriptor wins; receiver remains obj.
```

**Hinglish:** Property pehle object ke own keys mein search hoti hai, phir prototype chain mein. Accessor ho toh receiver ka context relevant hota hai.

### Q078

**What is the distinction between constructor.prototype and an instance prototype?**

Level: Intermediate

**English:** A constructible function's prototype property often supplies the internal prototype of newly constructed instances. It is not the internal prototype of the constructor function itself.

**Hinglish:** Constructor.prototype object future instances ke internal prototype ke liye use hota hai. Constructor function ka khud ka prototype chain alag cheez hai.

### Q079

**How do you test whether a key is an own property?**

Level: Beginner

**English:** Object.hasOwn(obj, key) ignores inherited properties and works even for objects without Object.prototype methods.

**Illustration:** Own keys versus inherited keys

```js
const o = Object.create({ x: 1 });
o.y = 2;
return [Object.keys(o), 'x' in o, Object.hasOwn(o, 'x')];
```

**Expected JSON:** [["y"],true,false]

**Hinglish:** Object.hasOwn(obj,key) own property test karta hai, even property value undefined ho. Prototype se inherited key own nahi hai.

### Q080

**How does the in operator differ from Object.hasOwn?**

Level: Intermediate

**English:** The in operator finds own or inherited properties. Object.hasOwn reports only keys directly present on the object.

**Illustration:** Own keys versus inherited keys

```js
const o = Object.create({ x: 1 });
o.y = 2;
return [Object.keys(o), 'x' in o, Object.hasOwn(o, 'x')];
```

**Expected JSON:** [["y"],true,false]

**Hinglish:** in operator own aur inherited dono keys check karta hai. Object.hasOwn sirf directly stored property check karta hai.

### Q081

**What is a data property descriptor?**

Level: Intermediate

**English:** It has a stored value and flags for writable, enumerable and configurable. These flags govern assignment, enumeration and descriptor changes.

**Hinglish:** Data descriptor value, writable, enumerable aur configurable flags batata hai; ye decide karte hain property kaise read/write/enumerate ho sakti hai.

### Q082

**What is an accessor property?**

Level: Intermediate

**English:** A descriptor with getter and/or setter functions instead of a stored value. Access can execute arbitrary logic and cause side effects.

**Hinglish:** Accessor descriptor getter/setter functions define karta hai; stored value ki jagah access par logic invoke ho sakta hai.

### Q083

**How does Object.defineProperty initialize omitted flags?**

Level: Intermediate

**English:** When defining a new property without specifying writable, enumerable and configurable, the flags default to false. Assignment-created properties usually have all three true.

**Illustration:** Object property descriptor flags

```js
const o = {};
Object.defineProperty(o, 'n', { value: 2 });
return [Object.keys(o), Object.getOwnPropertyDescriptor(o, 'n').writable];
```

**Expected JSON:** [[],false]

**Hinglish:** Nayi Object.defineProperty descriptor mein omitted boolean flags false hote hain. Normal literal properties ke defaults in se alag hote hain.

### Q084

**What does Object.preventExtensions prevent?**

Level: Intermediate

**English:** It prevents adding own properties and changing the prototype to a different value. Existing writable properties can still change, and configurable ones may be deleted.

**Hinglish:** preventExtensions naye own properties add karne se rokta hai, lekin existing writable properties ko change aur configurable ko delete kar sakte ho.

### Q085

**How does Object.seal differ from freeze?**

Level: Intermediate

**English:** Seal prevents extensions and makes existing properties nonconfigurable. Freeze additionally makes data properties nonwritable; accessors and nested objects may still perform mutation.

**Hinglish:** Seal additions/deletions rokta hai, existing writable fields update ho sakte hain. Freeze data properties ko bhi non-writable karta hai.

### Q086

**Why is Object.freeze shallow?**

Level: Intermediate

**English:** It operates on the object's own descriptors but does not recursively freeze referenced objects. A nested array or object can remain mutable.

**Illustration:** Freeze shallow mutation

```js
const a = Object.freeze({ nested: { x: 1 } });
a.nested.x = 9;
return [Object.isFrozen(a), a.nested.x];
```

**Expected JSON:** [true,9]

**Hinglish:** Freeze direct object properties ko lock karta hai; nested object still mutable ho sakta hai. Deep freeze ko recursive traversal aur cycle handling chahiye.

### Q087

**What is prototype pollution?**

Level: Advanced

**English:** Untrusted input is used to write to dangerous inherited paths, modifying shared prototype behavior. Validate keys, use Map or null-prototype dictionaries and avoid unsafe generic path assignment.

**Hinglish:** Unsafe object merging prototype chain ko change kar sakti hai aur unrelated lookups affect ho sakte hain. Allowed keys validate karo aur safe dictionary use karo.

### Q088

**What does Object.assign copy?**

Level: Intermediate

**English:** Own enumerable string and symbol properties are read from sources and assigned to a target. It is shallow and may invoke source getters or target setters.

**Illustration:** Assign invokes a setter

```js
let seen = [];
const target = {
  set n(v) {
    seen.push(v);
  },
};
Object.assign(target, { n: 6 });
return seen;
```

**Expected JSON:** [6]

**Hinglish:** Object.assign source ke enumerable own string aur symbol keys read karke target par assign karta hai. Nested objects references hi rehte hain.

### Q089

**How does object spread differ from Object.assign?**

Level: Intermediate

**English:** Both copy own enumerable properties shallowly. Spread defines data properties in a new object literal rather than invoking target setters as assign can.

**Illustration:** Spread converts getter to data property

```js
let count = 0;
const src = {
  get n() {
    return ++count;
  },
};
const dst = { ...src };
return [dst.n, dst.n, count];
```

**Expected JSON:** [1,1,1]

**Hinglish:** Object spread fresh own properties create karta hai; assign existing target setter ko invoke kar sakta hai. Dono shallow aur source accessors read karte hain.

### Q090

**Why can JSON serialization fail as a cloning technique?**

Level: Intermediate

**English:** It cannot preserve functions, undefined, symbols, cyclic graphs, BigInt or custom prototypes. Dates become strings and some values are dropped or replaced.

**Hinglish:** JSON round trip BigInt/cycles par fail kar sakta hai aur Date, undefined, function, Map ki original semantics lose karta hai. General clone nahi hai.

### Q091

**What can structuredClone preserve?**

Level: Intermediate

**English:** It handles cyclic graph references and many structured built-in types such as Date, Map and typed arrays. Functions and DOM nodes generally are not cloneable; it is not a custom prototype copier.

**Illustration:** Structured graph clone

```js
const o = { x: 1 };
o.self = o;
const c = structuredClone(o);
return [c !== o, c.self === c, c.x];
```

**Expected JSON:** [true,true,1]

**Hinglish:** structuredClone supported object graphs ke cycles, arrays, Map, Set aur Date preserve kar sakta hai. Functions aur DOM nodes jaise unsupported types clone nahi hote.

### Q092

**What does transferring an ArrayBuffer do?**

Level: Advanced

**English:** A supported structured clone transfer moves ownership of its memory into the result. The original buffer is detached and should no longer be used.

**Illustration:** ArrayBuffer transfer detaches

```js
const b = new ArrayBuffer(4);
const c = structuredClone(b, { transfer: [b] });
return [b.byteLength, c.byteLength];
```

**Expected JSON:** [0,4]

**Hinglish:** Transfer ArrayBuffer ka backing data destination ko move karta hai aur original buffer detached ho jata hai. Old views use karna safe nahi.

### Q093

**What key order does Object.keys follow?**

Level: Intermediate

**English:** Own enumerable string keys are reported in the specified property order: array-index keys numerically first, other string keys by creation order. Symbols are excluded.

**Illustration:** Object integer-like key ordering

```js
const o = { z: 0, 10: 1, 2: 2, a: 3 };
return Object.keys(o);
```

**Expected JSON:** ["2","10","z","a"]

**Hinglish:** Object.keys own enumerable string keys deta hai: array-index keys pehle numeric order mein, phir baaki strings insertion order mein.

### Q094

**How can you list own symbol keys?**

Level: Intermediate

**English:** Object.getOwnPropertySymbols returns own symbol keys regardless of enumerability. Reflect.ownKeys combines all own string and symbol keys.

**Illustration:** Symbol property enumeration

```js
const s = Symbol('k'),
  o = { [s]: 4, a: 2 };
return [
  Object.keys(o),
  Reflect.ownKeys(o).length,
  Object.getOwnPropertySymbols(o).length,
];
```

**Expected JSON:** [["a"],2,1]

**Hinglish:** Object.getOwnPropertySymbols own symbol keys deta hai; Reflect.ownKeys strings aur symbols dono deta hai including non-enumerable.

### Q095

**Why is for-in usually wrong for array values?**

Level: Intermediate

**English:** It enumerates enumerable property names, potentially inherited and nonindex keys. Use for-of for iterable values or a dedicated indexed loop for index control.

**Hinglish:** for-in keys iterate karta hai aur inherited enumerable keys bhi la sakta hai. Array values ke liye for-of ya appropriate array method use karo.

### Q096

**When should you prefer Map over plain objects?**

Level: Beginner

**English:** Map supports arbitrary key identity and has explicit size, iteration and mutation operations. Objects are valuable for fixed named records and JSON serialization.

**Hinglish:** Map arbitrary key types aur convenient size/iteration support karta hai. String-oriented records aur JSON interchange ke liye plain object simpler ho sakta hai.

### Q097

**How does a Proxy intercept operations?**

Level: Advanced

**English:** A proxy wraps a target and handler; traps can customize operations such as get, set or ownKeys. The engine enforces invariants for some target descriptors.

**Hinglish:** Proxy traps property reads, writes, calls aur doosre operations intercept karte hain. Handler ko target invariants respect karne padte hain.

### Q098

**What does Reflect.get's receiver argument matter for?**

Level: Advanced

**English:** It specifies this for a getter and participates in normal property lookup behavior. A proxy get trap can pass the receiver through to preserve delegation semantics.

**Hinglish:** Reflect.get mein receiver specify karne se getter ka this control hota hai, even property prototype par ho. Proxy forwarding mein useful hai.

### Q099

**What is revocable proxy useful for?**

Level: Advanced

**English:** Proxy.revocable returns a proxy and a revoke function. After revocation, operations on that proxy throw, enabling controlled termination of access.

**Hinglish:** Revocable proxy temporary access deta hai; revoke ke baad proxy operations throw karte hain. Target ko separately reference karne wala code still access kar sakta hai.

### Q100

**What is private ownership using a WeakMap?**

Level: Intermediate

**English:** Store metadata keyed by object identity in a WeakMap inaccessible to unrelated code. The map does not keep an otherwise unreachable object key alive.

**Hinglish:** WeakMap object ke saath metadata associate karta hai, bina key ko independently alive rakhne ke. Map private closure mein rakhna encapsulation de sakta hai.
