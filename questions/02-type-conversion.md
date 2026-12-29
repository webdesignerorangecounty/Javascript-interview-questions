# Type Conversion

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q031 · When does strict equality return true?](#q031)
- [Q032 · How is Object.is different from ===?](#q032)
- [Q033 · What equality algorithm does Set use?](#q033)
- [Q034 · Which values become false in boolean conversion?](#q034)
- [Q035 · How does + choose concatenation or arithmetic?](#q035)
- [Q036 · Why does Number.isNaN differ from isNaN?](#q036)
- [Q037 · Why is parseInt('42px', 10) not Number('42px')?](#q037)
- [Q038 · Why specify a radix to parseInt?](#q038)
- [Q039 · How do Number and parseFloat handle empty strings?](#q039)
- [Q040 · What determines object-to-primitive conversion?](#q040)
- [Q041 · Can you concatenate a Symbol implicitly?](#q041)
- [Q042 · Why do identical-looking objects compare unequal?](#q042)
- [Q043 · What does loose equality do for null and undefined?](#q043)
- [Q044 · What is special about BigInt and Number arithmetic?](#q044)
- [Q045 · How does an empty array become zero in arithmetic?](#q045)
- [Q046 · Why does Boolean([]) return true?](#q046)
- [Q047 · What is a wrapper object?](#q047)
- [Q048 · How can custom coercion become a security concern?](#q048)

## Q031

**When does strict equality return true?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Operands must have the same type; primitives compare by the corresponding value rules, objects by identity. Number NaN is unequal to itself and signed zero values compare equal.

**Hinglish:** Strict equality type coercion nahi karti. Same primitive value match karta hai, objects reference identity se compare hote hain; NaN khud se equal nahi.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q032

**How is Object.is different from ===?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Object.is treats NaN as equal to NaN and distinguishes +0 from -0. Both compare object identities rather than deep contents.

**Runnable illustration — Object.is signed zero**

```js
return [0 === -0, Object.is(0, -0), Object.is(NaN, NaN), NaN === NaN];
```

**Expected JSON:**

```json
[true,false,true,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o050)

**Hinglish:** Object.is NaN ko NaN ke equal aur +0 ko -0 se different maanta hai. Normal strict comparison in dono cases mein ulta behavior deta hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q033

**What equality algorithm does Set use?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** SameValueZero considers NaN equal to itself and both signed zeros equal. Objects still match by identity, not by structure.

**Runnable illustration — Set objects and primitive identities**

```js
const a = { n: 1 },
  b = { n: 1 };
return [new Set([a, b, a]).size, new Set([+0, -0, NaN, NaN]).size];
```

**Expected JSON:**

```json
[2,2]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o016)

**Hinglish:** Set SameValueZero use karta hai: NaN duplicates aur signed zeros merge hote hain, par alag object references distinct rehte hain.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q034

**Which values become false in boolean conversion?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** False, undefined, null, zero (including -0), 0n, NaN and the empty string are falsy. Ordinary objects are truthy; document.all is a historical browser exception.

**Hinglish:** false, null, undefined, numeric zero, 0n, NaN aur empty string falsy hain. Normal objects truthy hote hain; document.all legacy exception hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q035

**How does + choose concatenation or arithmetic?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It converts both operands to primitives. A string operand then selects concatenation; otherwise numeric arithmetic applies, with Number and BigInt mixing forbidden.

**Hinglish:** Plus operator pehle primitive conversion karta hai. Koi operand string hai toh concatenation, otherwise numeric addition; BigInt aur Number mixing error deta hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q036

**Why does Number.isNaN differ from isNaN?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Number.isNaN is true only for the actual numeric NaN value. Global isNaN first coerces the argument to number, which can turn nonnumeric strings into NaN.

**Runnable illustration — Number conversion selection**

```js
return [
  Number('  '),
  parseInt('16px', 10),
  Number.isNaN(Number('16px')),
  parseInt('101', 2),
];
```

**Expected JSON:**

```json
[0,16,true,5]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o054)

**Hinglish:** Number.isNaN sirf actual numeric NaN par true deta hai. Global isNaN pehle coercion karta hai, isliye text inputs ke results surprising ho sakte hain.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q037

**Why is parseInt('42px', 10) not Number('42px')?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** parseInt consumes a valid prefix for the requested radix; Number requires the whole string to represent a number after whitespace handling.

**Runnable illustration — Number conversion selection**

```js
return [
  Number('  '),
  parseInt('16px', 10),
  Number.isNaN(Number('16px')),
  parseInt('101', 2),
];
```

**Expected JSON:**

```json
[0,16,true,5]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o054)

**Hinglish:** parseInt valid numeric prefix 42 read karta hai. Number ko poori string valid number chahiye, isliye '42px' NaN hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q038

**Why specify a radix to parseInt?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The radix expresses the intended digit base and avoids accidental handling of prefixed strings. For decimal input use 10.

**Hinglish:** Radix parsing ka base explicitly batata hai. parseInt('10', 2) ka result 2 hai aur radix 10 decimal intention clear karta hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q039

**How do Number and parseFloat handle empty strings?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Number trims an empty string and produces zero. parseFloat does not find a numeric prefix and returns NaN.

**Hinglish:** Number empty ya whitespace-only string ko zero karta hai. parseFloat ko valid number prefix na mile toh NaN deta hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q040

**What determines object-to-primitive conversion?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Symbol.toPrimitive can supply a primitive for a requested hint; otherwise valueOf and toString are tried in a hint-dependent order. Returning only objects ultimately throws TypeError.

**Runnable illustration — Object string coercion hint**

```js
const seen = [];
const obj = {
  [Symbol.toPrimitive](hint) {
    seen.push(hint);
    return 3;
  },
};
return [obj + 2, String(obj), seen];
```

**Expected JSON:**

```json
[5,"3",["default","string"]]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o048)

**Hinglish:** Object primitive banate waqt Symbol.toPrimitive aur hint ke hisab se valueOf/toString use ho sakte hain. Custom method result primitive hona chahiye.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q041

**Can you concatenate a Symbol implicitly?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Ordinary string concatenation with a symbol may throw TypeError. String(symbol) explicitly produces its descriptive string; this distinction prevents accidental coercion.

**Hinglish:** Symbol ko implicit string concatenation mein convert karne par TypeError aa sakta hai. Explicit String(symbol) description-based representation deta hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q042

**Why do identical-looking objects compare unequal?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Each object creation creates a separate identity. Compare selected fields or an explicit deep equality algorithm when content comparison is required.

**Runnable illustration — Set objects and primitive identities**

```js
const a = { n: 1 },
  b = { n: 1 };
return [new Set([a, b, a]).size, new Set([+0, -0, NaN, NaN]).size];
```

**Expected JSON:**

```json
[2,2]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o016)

**Hinglish:** Do separately created objects same fields rakh sakte hain, fir bhi identity alag hoti hai. Structural equality ke liye properties compare karni padti hain.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q043

**What does loose equality do for null and undefined?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They compare equal with ==, but neither equals other primitive values by this special rule. For ordinary application code use explicit conditions or ===.

**Runnable illustration — Loose equality empty string**

```js
return ['' == 0, '' === 0, null == undefined, null == 0];
```

**Expected JSON:**

```json
[true,false,true,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o049)

**Hinglish:** Loose equality null aur undefined ko equal maanta hai, jabki strict equality nahi. Is behavior ko intentional nullish check mein use kar sakte ho.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q044

**What is special about BigInt and Number arithmetic?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Mixed arithmetic throws rather than silently narrowing precision. Explicitly convert based on range requirements; relational and loose equality comparisons have separate rules.

**Hinglish:** BigInt exact integers represent karta hai, Number floating-point. Arithmetic mein dono ko direct mix nahi kar sakte; conversion precision ke saath choose karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q045

**How does an empty array become zero in arithmetic?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Array-to-primitive conversion normally produces an empty string, then numeric conversion yields zero. This explains coercion but isn't a recommended coding technique.

**Hinglish:** Empty array primitive conversion mein empty string ban sakta hai, jo numeric conversion mein zero hai. Isi wajah se subtraction jaise operations surprising lag sakte hain.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q046

**Why does Boolean([]) return true?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Array values are objects, and ordinary objects are truthy even if they have length zero. Test length explicitly.

**Hinglish:** Array object hai, aur empty object bhi truthy hota hai. Empty check ke liye length === 0 use karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q047

**What is a wrapper object?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Object(3) or new Number(3) makes an object holding a primitive value internally. It is truthy and not strictly equal to 3; prefer primitives for ordinary data.

**Runnable illustration — Boolean object truthiness**

```js
const x = new Boolean(false);
return [Boolean(x), x.valueOf(), x === false];
```

**Expected JSON:**

```json
[true,false,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o051)

**Hinglish:** String, number jaise primitive values property access par temporary object-like wrapper behavior dikhate hain. Explicit new Boolean(false) object truthy hota hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q048

**How can custom coercion become a security concern?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Coercion can invoke user-controlled methods and getters, leading to side effects or exceptions. Validate external data and avoid assuming object conversion is pure.

**Hinglish:** Untrusted object ka custom conversion hook code chala sakta hai. Implicit stringification aur comparison se pehle input ko trusted plain values tak restrict karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)
