# Objects Prototypes

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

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

## Q076

**How can an object be created without Object.prototype?**

Level: Beginner

<details><summary>Interview answer</summary>

Object.create(null) makes an object with null prototype, so inherited methods such as toString are absent. Use Object.hasOwn for property membership.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q077

**How does prototype delegation resolve a property?**

Level: Intermediate

<details><summary>Interview answer</summary>

Lookup tries the object's own property, then walks the prototype links until it finds a matching descriptor or reaches null.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q078

**What is the distinction between constructor.prototype and an instance prototype?**

Level: Intermediate

<details><summary>Interview answer</summary>

A constructible function's prototype property often supplies the internal prototype of newly constructed instances. It is not the internal prototype of the constructor function itself.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q079

**How do you test whether a key is an own property?**

Level: Beginner

<details><summary>Interview answer</summary>

Object.hasOwn(obj, key) ignores inherited properties and works even for objects without Object.prototype methods.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q080

**How does the in operator differ from Object.hasOwn?**

Level: Intermediate

<details><summary>Interview answer</summary>

The in operator finds own or inherited properties. Object.hasOwn reports only keys directly present on the object.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q081

**What is a data property descriptor?**

Level: Intermediate

<details><summary>Interview answer</summary>

It has a stored value and flags for writable, enumerable and configurable. These flags govern assignment, enumeration and descriptor changes.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q082

**What is an accessor property?**

Level: Intermediate

<details><summary>Interview answer</summary>

A descriptor with getter and/or setter functions instead of a stored value. Access can execute arbitrary logic and cause side effects.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q083

**How does Object.defineProperty initialize omitted flags?**

Level: Intermediate

<details><summary>Interview answer</summary>

When defining a new property without specifying writable, enumerable and configurable, the flags default to false. Assignment-created properties usually have all three true.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q084

**What does Object.preventExtensions prevent?**

Level: Intermediate

<details><summary>Interview answer</summary>

It prevents adding own properties and changing the prototype to a different value. Existing writable properties can still change, and configurable ones may be deleted.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q085

**How does Object.seal differ from freeze?**

Level: Intermediate

<details><summary>Interview answer</summary>

Seal prevents extensions and makes existing properties nonconfigurable. Freeze additionally makes data properties nonwritable; accessors and nested objects may still perform mutation.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q086

**Why is Object.freeze shallow?**

Level: Intermediate

<details><summary>Interview answer</summary>

It operates on the object's own descriptors but does not recursively freeze referenced objects. A nested array or object can remain mutable.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q087

**What is prototype pollution?**

Level: Advanced

<details><summary>Interview answer</summary>

Untrusted input is used to write to dangerous inherited paths, modifying shared prototype behavior. Validate keys, use Map or null-prototype dictionaries and avoid unsafe generic path assignment.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q088

**What does Object.assign copy?**

Level: Intermediate

<details><summary>Interview answer</summary>

Own enumerable string and symbol properties are read from sources and assigned to a target. It is shallow and may invoke source getters or target setters.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q089

**How does object spread differ from Object.assign?**

Level: Intermediate

<details><summary>Interview answer</summary>

Both copy own enumerable properties shallowly. Spread defines data properties in a new object literal rather than invoking target setters as assign can.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q090

**Why can JSON serialization fail as a cloning technique?**

Level: Intermediate

<details><summary>Interview answer</summary>

It cannot preserve functions, undefined, symbols, cyclic graphs, BigInt or custom prototypes. Dates become strings and some values are dropped or replaced.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q091

**What can structuredClone preserve?**

Level: Intermediate

<details><summary>Interview answer</summary>

It handles cyclic graph references and many structured built-in types such as Date, Map and typed arrays. Functions and DOM nodes generally are not cloneable; it is not a custom prototype copier.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q092

**What does transferring an ArrayBuffer do?**

Level: Advanced

<details><summary>Interview answer</summary>

A supported structured clone transfer moves ownership of its memory into the result. The original buffer is detached and should no longer be used.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q093

**What key order does Object.keys follow?**

Level: Intermediate

<details><summary>Interview answer</summary>

Own enumerable string keys are reported in the specified property order: array-index keys numerically first, other string keys by creation order. Symbols are excluded.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q094

**How can you list own symbol keys?**

Level: Intermediate

<details><summary>Interview answer</summary>

Object.getOwnPropertySymbols returns own symbol keys regardless of enumerability. Reflect.ownKeys combines all own string and symbol keys.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q095

**Why is for-in usually wrong for array values?**

Level: Intermediate

<details><summary>Interview answer</summary>

It enumerates enumerable property names, potentially inherited and nonindex keys. Use for-of for iterable values or a dedicated indexed loop for index control.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q096

**When should you prefer Map over plain objects?**

Level: Beginner

<details><summary>Interview answer</summary>

Map supports arbitrary key identity and has explicit size, iteration and mutation operations. Objects are valuable for fixed named records and JSON serialization.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q097

**How does a Proxy intercept operations?**

Level: Advanced

<details><summary>Interview answer</summary>

A proxy wraps a target and handler; traps can customize operations such as get, set or ownKeys. The engine enforces invariants for some target descriptors.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q098

**What does Reflect.get's receiver argument matter for?**

Level: Advanced

<details><summary>Interview answer</summary>

It specifies this for a getter and participates in normal property lookup behavior. A proxy get trap can pass the receiver through to preserve delegation semantics.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q099

**What is revocable proxy useful for?**

Level: Advanced

<details><summary>Interview answer</summary>

Proxy.revocable returns a proxy and a revoke function. After revocation, operations on that proxy throw, enabling controlled termination of access.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q100

**What is private ownership using a WeakMap?**

Level: Intermediate

<details><summary>Interview answer</summary>

Store metadata keyed by object identity in a WeakMap inaccessible to unrelated code. The map does not keep an otherwise unreachable object key alive.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)
