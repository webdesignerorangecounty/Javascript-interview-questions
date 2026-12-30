# Objects Prototypes

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

### Quick comparison cheat sheet

| Feature | Shallow Copy (`{...o}`) | `structuredClone(o)` | `JSON.parse(JSON.stringify(o))` |
|---|---|---|---|
| Nested objects | Shared reference | Deep cloned | Deep cloned |
| `Date` / `Map` / `Set` | Reference | Preserved | Lost / stringified |
| Cyclic refs | Works | Supported | Throws TypeError |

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

**English:** Object.create(null) makes an object with null prototype, so inherited methods such as toString are absent. Use Object.hasOwn for property membership.

**Why it matters / practical detail:** A null-prototype dictionary avoids inherited names such as toString, making it useful for arbitrary string keys. It also lacks familiar object methods, so call Object.hasOwn explicitly.

**Hinglish:** Object.create(null) prototype-less dictionary banata hai. Isme inherited toString ya hasOwnProperty nahi, so Object.hasOwn use karo.

**Example se samjho:** Arbitrary string keys store karne mein inherited names se collision kam hota hai. Is object par usual methods nahi milenge, Object.hasOwn explicitly use karo.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q077

**How does prototype delegation resolve a property?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Lookup tries the object's own property, then walks the prototype links until it finds a matching descriptor or reaches null.

**Why it matters / practical detail:** A property shadowed by an own descriptor hides the inherited property; deleting that own property can expose the inherited value again. A getter found in the chain still uses the original receiver.

**Hinglish:** Property pehle object ke own keys mein search hoti hai, phir prototype chain mein. Accessor ho toh receiver ka context relevant hota hai.

**Example se samjho:** Own property prototype ki property ko shadow kar sakti hai. Own value delete karne par inherited value fir dikhegi; inherited getter ka receiver original object reh sakta hai.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q078

**What is the distinction between constructor.prototype and an instance prototype?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A constructible function's prototype property often supplies the internal prototype of newly constructed instances. It is not the internal prototype of the constructor function itself.

**Why it matters / practical detail:** An instance created with new links to the constructor's prototype object as it exists at creation time. Replacing the constructor's prototype later does not automatically change the earlier instance's link.

**Hinglish:** Constructor.prototype object future instances ke internal prototype ke liye use hota hai. Constructor function ka khud ka prototype chain alag cheez hai.

**Example se samjho:** new ke time instance ka internal prototype constructor.prototype se link hota hai. Baad mein constructor.prototype replace karne par purane instance ka link automatically nahi badalta.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q079

**How do you test whether a key is an own property?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Object.hasOwn(obj, key) ignores inherited properties and works even for objects without Object.prototype methods.

**Why it matters / practical detail:** Calling obj.hasOwnProperty can fail if the object defines that name itself or lacks Object.prototype. Object.hasOwn(obj, key) avoids both problems.

**Runnable illustration — Own keys versus inherited keys**

```js
const o = Object.create({ x: 1 });
o.y = 2;
return [Object.keys(o), 'x' in o, Object.hasOwn(o, 'x')];
```

**Expected JSON:**

```json
[["y"],true,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o022)

**Hinglish:** Object.hasOwn(obj,key) own property test karta hai, even property value undefined ho. Prototype se inherited key own nahi hai.

**Example se samjho:** Object ke andar hasOwnProperty naam ki own key ho sakti hai ya prototype null ho sakta hai. Object.hasOwn se check safe aur clear rahega.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q080

**How does the in operator differ from Object.hasOwn?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The in operator finds own or inherited properties. Object.hasOwn reports only keys directly present on the object.

**Why it matters / practical detail:** An API payload might inherit a property that passes in but is not supplied as own input. For accepting fields actually present on the payload, prefer an own-property check.

**Runnable illustration — Own keys versus inherited keys**

```js
const o = Object.create({ x: 1 });
o.y = 2;
return [Object.keys(o), 'x' in o, Object.hasOwn(o, 'x')];
```

**Expected JSON:**

```json
[["y"],true,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o022)

**Hinglish:** in operator own aur inherited dono keys check karta hai. Object.hasOwn sirf directly stored property check karta hai.

**Example se samjho:** Payload mein inherited property hone par in true ho sakta hai. Sirf actual supplied field accept karna ho toh own-property check lagao.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q081

**What is a data property descriptor?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It has a stored value and flags for writable, enumerable and configurable. These flags govern assignment, enumeration and descriptor changes.

**Why it matters / practical detail:** Descriptors distinguish whether a field may be assigned, enumerated or reconfigured. A read-only data property can still refer to a mutable nested object.

**Hinglish:** Data descriptor value, writable, enumerable aur configurable flags batata hai; ye decide karte hain property kaise read/write/enumerate ho sakti hai.

**Example se samjho:** Descriptor se assignment, enumeration aur redefinition control hoti hain. Read-only property ke andar referenced object phir bhi mutable ho sakta hai.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q082

**What is an accessor property?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** A descriptor with getter and/or setter functions instead of a stored value. Access can execute arbitrary logic and cause side effects.

**Why it matters / practical detail:** An accessor is executable behavior, not a stored data field. Enumerating keys does not inherently read getters, but copying values or logging properties may execute them.

**Hinglish:** Accessor descriptor getter/setter functions define karta hai; stored value ki jagah access par logic invoke ho sakta hai.

**Example se samjho:** Accessor value store karne ki jagah function se value calculate karta hai. Copying ya reading par getter chal sakta hai, sirf key listing par necessarily nahi.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q083

**How does Object.defineProperty initialize omitted flags?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** When defining a new property without specifying writable, enumerable and configurable, the flags default to false. Assignment-created properties usually have all three true.

**Why it matters / practical detail:** When defining a property manually, omitted writable, enumerable and configurable attributes default to false for a new data property. Set flags explicitly when normal mutable enumeration is intended.

**Runnable illustration — Object property descriptor flags**

```js
const o = {};
Object.defineProperty(o, 'n', { value: 2 });
return [Object.keys(o), Object.getOwnPropertyDescriptor(o, 'n').writable];
```

**Expected JSON:**

```json
[[],false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o023)

**Hinglish:** Nayi Object.defineProperty descriptor mein omitted boolean flags false hote hain. Normal literal properties ke defaults in se alag hote hain.

**Example se samjho:** defineProperty mein flags omit karoge toh new data property default readonly/non-enumerable/non-configurable ho sakti hai. Required flags explicitly set karo.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q084

**What does Object.preventExtensions prevent?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It prevents adding own properties and changing the prototype to a different value. Existing writable properties can still change, and configurable ones may be deleted.

**Why it matters / practical detail:** Preventing extensions rejects new own properties but existing writable fields may still be changed and configurable ones removed. It is not a complete immutability guard.

**Hinglish:** preventExtensions naye own properties add karne se rokta hai, lekin existing writable properties ko change aur configurable ko delete kar sakte ho.

**Example se samjho:** preventExtensions nayi own properties rokta hai, existing writable field change aur configurable field delete ho sakti hai. Isko freeze ka replacement mat samjho.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q085

**How does Object.seal differ from freeze?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Seal prevents extensions and makes existing properties nonconfigurable. Freeze additionally makes data properties nonwritable; accessors and nested objects may still perform mutation.

**Why it matters / practical detail:** A sealed record keeps its set of own keys fixed but can still update writable values. A frozen record also makes existing data properties non-writable.

**Hinglish:** Seal additions/deletions rokta hai, existing writable fields update ho sakte hain. Freeze data properties ko bhi non-writable karta hai.

**Example se samjho:** Seal structure ko fixed rakhta hai lekin writable values update ho sakti hain. Freeze existing data property ki assignment bhi rokta hai.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q086

**Why is Object.freeze shallow?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It operates on the object's own descriptors but does not recursively freeze referenced objects. A nested array or object can remain mutable.

**Why it matters / practical detail:** Freezing a configuration object does not recursively freeze a nested array of endpoints. Deep-freeze only deliberately and account for cyclic references and types that cannot be frozen as expected.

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

**Hinglish:** Freeze direct object properties ko lock karta hai; nested object still mutable ho sakta hai. Deep freeze ko recursive traversal aur cycle handling chahiye.

**Example se samjho:** Outer config freeze karna nested endpoints array ko automatically lock nahi karta. Deep freeze mein cycles aur special object types bhi handle karne padte hain.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q087

**What is prototype pollution?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Untrusted input is used to write to dangerous inherited paths, modifying shared prototype behavior. Validate keys, use Map or null-prototype dictionaries and avoid unsafe generic path assignment.

**Why it matters / practical detail:** Unsafe merging of user-controlled paths can modify shared prototype properties, affecting unrelated objects. Validate allowed keys and prefer safe own-key handling with a deliberate schema.

**Hinglish:** Unsafe object merging prototype chain ko change kar sakti hai aur unrelated lookups affect ho sakte hain. Allowed keys validate karo aur safe dictionary use karo.

**Example se samjho:** Untrusted key path merge se shared prototype modify ho sakta hai aur unrelated objects affect ho sakte hain. Allowed keys schema se validate karo.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q088

**What does Object.assign copy?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Own enumerable string and symbol properties are read from sources and assigned to a target. It is shallow and may invoke source getters or target setters.

**Why it matters / practical detail:** Assign invokes reads on source properties and writes on the target, so getters and setters can execute. Nested values are still aliases unless copied separately.

**Runnable illustration — Assign invokes a setter**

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

**Expected JSON:**

```json
[6]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o025)

**Hinglish:** Object.assign source ke enumerable own string aur symbol keys read karke target par assign karta hai. Nested objects references hi rehte hain.

**Example se samjho:** Object.assign source getter aur target setter trigger kar sakta hai. Nested objects shallow copy mein same reference share karte hain.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q089

**How does object spread differ from Object.assign?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Both copy own enumerable properties shallowly. Spread defines data properties in a new object literal rather than invoking target setters as assign can.

**Why it matters / practical detail:** Spread creates own data properties on the new object, whereas assign can invoke an existing target setter. Both read source getters and copy references rather than recursively cloning.

**Runnable illustration — Spread converts getter to data property**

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

**Expected JSON:**

```json
[1,1,1]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o026)

**Hinglish:** Object spread fresh own properties create karta hai; assign existing target setter ko invoke kar sakta hai. Dono shallow aur source accessors read karte hain.

**Example se samjho:** Spread naye object mein own data property create karta hai; assign existing target setter invoke kar sakta hai. Dono source getter read aur shallow copy karte hain.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q090

**Why can JSON serialization fail as a cloning technique?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It cannot preserve functions, undefined, symbols, cyclic graphs, BigInt or custom prototypes. Dates become strings and some values are dropped or replaced.

**Why it matters / practical detail:** JSON round-trip can omit undefined and functions, turn dates into strings, reject BigInt or cyclic data, and lose Map/Set semantics. Choose cloning by the types required in the actual contract.

**Hinglish:** JSON round trip BigInt/cycles par fail kar sakta hai aur Date, undefined, function, Map ki original semantics lose karta hai. General clone nahi hai.

**Example se samjho:** JSON parse/stringify date ko string, undefined ko omit aur cyclic data ya BigInt ko error bana sakta hai. Actual data types ke hisab se cloning method choose karo.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q091

**What can structuredClone preserve?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It handles cyclic graph references and many structured built-in types such as Date, Map and typed arrays. Functions and DOM nodes generally are not cloneable; it is not a custom prototype copier.

**Why it matters / practical detail:** Structured cloning handles cyclic references and supported built-ins such as Map and Date, but cannot clone functions. It does not recreate arbitrary prototype behavior or accessors faithfully.

**Runnable illustration — Structured graph clone**

```js
const o = { x: 1 };
o.self = o;
const c = structuredClone(o);
return [c !== o, c.self === c, c.x];
```

**Expected JSON:**

```json
[true,true,1]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o028)

**Hinglish:** structuredClone supported object graphs ke cycles, arrays, Map, Set aur Date preserve kar sakta hai. Functions aur DOM nodes jaise unsupported types clone nahi hote.

**Example se samjho:** structuredClone cycles, Map aur Date handle kar sakta hai par functions clone nahi karta. Custom class prototype aur accessor behavior preserve hona guaranteed nahi.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q092

**What does transferring an ArrayBuffer do?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A supported structured clone transfer moves ownership of its memory into the result. The original buffer is detached and should no longer be used.

**Why it matters / practical detail:** Transfer avoids copying a large binary buffer when sending it to a worker, but the sender must stop using the detached buffer. Use ordinary cloning if both sides need independent access.

**Runnable illustration — ArrayBuffer transfer detaches**

```js
const b = new ArrayBuffer(4);
const c = structuredClone(b, { transfer: [b] });
return [b.byteLength, c.byteLength];
```

**Expected JSON:**

```json
[0,4]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o077)

**Hinglish:** Transfer ArrayBuffer ka backing data destination ko move karta hai aur original buffer detached ho jata hai. Old views use karna safe nahi.

**Example se samjho:** Worker ko large buffer transfer karne se copy overhead bachta hai, par sender original detached buffer use nahi kar sakta. Dono ko data chahiye toh cloning choose karo.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q093

**What key order does Object.keys follow?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Own enumerable string keys are reported in the specified property order: array-index keys numerically first, other string keys by creation order. Symbols are excluded.

**Why it matters / practical detail:** Integer-index-like own keys are ordered before other string keys, while non-integer strings follow insertion order. Do not use object enumeration as arbitrary business sorting.

**Runnable illustration — Object integer-like key ordering**

```js
const o = { z: 0, 10: 1, 2: 2, a: 3 };
return Object.keys(o);
```

**Expected JSON:**

```json
["2","10","z","a"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o021)

**Hinglish:** Object.keys own enumerable string keys deta hai: array-index keys pehle numeric order mein, phir baaki strings insertion order mein.

**Example se samjho:** Object.keys mein integer-index keys pehle aa sakti hain. Business-specific sort chahiye toh explicit sorting karo, insertion order blindly assume mat karo.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q094

**How can you list own symbol keys?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Object.getOwnPropertySymbols returns own symbol keys regardless of enumerability. Reflect.ownKeys combines all own string and symbol keys.

**Why it matters / practical detail:** Symbols support metadata that does not appear in Object.keys or ordinary string-key iteration. Reflect.ownKeys returns both string and symbol keys, including non-enumerable ones.

**Runnable illustration — Symbol property enumeration**

```js
const s = Symbol('k'),
  o = { [s]: 4, a: 2 };
return [
  Object.keys(o),
  Reflect.ownKeys(o).length,
  Object.getOwnPropertySymbols(o).length,
];
```

**Expected JSON:**

```json
[["a"],2,1]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o024)

**Hinglish:** Object.getOwnPropertySymbols own symbol keys deta hai; Reflect.ownKeys strings aur symbols dono deta hai including non-enumerable.

**Example se samjho:** Symbol metadata Object.keys mein nahi dikhega. Saari own keys chahiye toh Reflect.ownKeys ya symbols ke liye Object.getOwnPropertySymbols use karo.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q095

**Why is for-in usually wrong for array values?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It enumerates enumerable property names, potentially inherited and nonindex keys. Use for-of for iterable values or a dedicated indexed loop for index control.

**Why it matters / practical detail:** For-in visits enumerable property names, including inherited ones, and skips holes; it is not a value iterator. For-of or standard array methods communicate iteration over values more directly.

**Hinglish:** for-in keys iterate karta hai aur inherited enumerable keys bhi la sakta hai. Array values ke liye for-of ya appropriate array method use karo.

**Example se samjho:** for-in enumerable keys iterate karta hai, inherited keys bhi aa sakti hain. Array values ke liye for-of ya appropriate array method use karo.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q096

**When should you prefer Map over plain objects?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Map supports arbitrary key identity and has explicit size, iteration and mutation operations. Objects are valuable for fixed named records and JSON serialization.

**Why it matters / practical detail:** Map preserves insertion order and accepts object keys without coercing them to strings. Plain objects are useful when the keys are known record fields and JSON serialization matters.

**Hinglish:** Map arbitrary key types aur convenient size/iteration support karta hai. String-oriented records aur JSON interchange ke liye plain object simpler ho sakta hai.

**Example se samjho:** Map mein object key identity ke saath store kar sakte ho. Known JSON fields ke record ke liye plain object aksar simpler rahega.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q097

**How does a Proxy intercept operations?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** A proxy wraps a target and handler; traps can customize operations such as get, set or ownKeys. The engine enforces invariants for some target descriptors.

**Why it matters / practical detail:** A proxy can intercept normal property reads or writes, but traps must respect invariants of non-configurable properties. Forward with Reflect when implementing transparent behavior.

**Hinglish:** Proxy traps property reads, writes, calls aur doosre operations intercept karte hain. Handler ko target invariants respect karne padte hain.

**Example se samjho:** Proxy get/set intercept kar sakta hai, par target ke non-configurable property invariants violate nahi kar sakta. Transparent forwarding mein Reflect useful hai.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q098

**What does Reflect.get's receiver argument matter for?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It specifies this for a getter and participates in normal property lookup behavior. A proxy get trap can pass the receiver through to preserve delegation semantics.

**Why it matters / practical detail:** When proxying an object with inherited getters, forwarding the original receiver ensures that getters use the expected this value. Calling target[key] directly may produce different behavior.

**Runnable illustration — Inherited getter with explicit receiver**

```js
const proto = {
  get name() {
    return this.firstName;
  },
};
const obj = Object.create(proto);
obj.firstName = 'Ali';
const receiver = { firstName: 'Sara' };
return [obj.name, Reflect.get(obj, 'name', receiver)];
```

**Expected JSON:**

```json
["Ali","Sara"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o126)

**Hinglish:** Reflect.get mein receiver specify karne se getter ka this control hota hai, even property prototype par ho. Proxy forwarding mein useful hai.

**Example se samjho:** Inherited getter ka correct this preserve karne ke liye Reflect.get ke receiver argument ko forward karo. target[key] direct read mein receiver change ho sakta hai.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q099

**What is revocable proxy useful for?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Proxy.revocable returns a proxy and a revoke function. After revocation, operations on that proxy throw, enabling controlled termination of access.

**Why it matters / practical detail:** Revocation provides a way to invalidate a previously issued wrapper, for example after an isolated session closes. After revoke, operations on the proxy throw rather than silently failing.

**Hinglish:** Revocable proxy temporary access deta hai; revoke ke baad proxy operations throw karte hain. Target ko separately reference karne wala code still access kar sakta hai.

**Example se samjho:** Revocable proxy session close hone par wrapper ko invalidate kar sakta hai. Revoke ke baad operation TypeError dega, isliye invalidation path handle karo.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)

---

## Q100

**What is private ownership using a WeakMap?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Store metadata keyed by object identity in a WeakMap inaccessible to unrelated code. The map does not keep an otherwise unreachable object key alive.

**Why it matters / practical detail:** A WeakMap keyed by instance lets a module associate hidden metadata without exposing it as an own property and without solely retaining the instance. Code with the map reference can still access that metadata.

**Hinglish:** WeakMap object ke saath metadata associate karta hai, bina key ko independently alive rakhne ke. Map private closure mein rakhna encapsulation de sakta hai.

**Example se samjho:** WeakMap instance ke saath private-like metadata attach karta hai aur instance ko sirf key ke roop mein keep alive nahi karta. Map reference wale code ko access phir bhi hai.

</details>

[Back to chapter](#objects-prototypes) · [All topics](../README.md#interview-theory)
