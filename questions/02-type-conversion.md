# Type Conversion

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

### Quick comparison cheat sheet

| Operator | Coercion | `NaN === NaN` | `+0 === -0` | Best Use |
|---|---|---|---|---|
| `==` | Yes (Abstract) | `false` | `true` | Rarely (`x == null`) |
| `===` | No (Strict) | `false` | `true` | Default comparisons |
| `Object.is` | No | `true` | `false` | Exact value identity |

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

**Why it matters / practical detail:** Strict equality is suitable for stable IDs of the same type; it does not answer whether two independent arrays contain the same elements. Also handle NaN separately when validating numeric calculations.

**Hinglish:** Strict equality type coercion nahi karti. Same primitive value match karta hai, objects reference identity se compare hote hain; NaN khud se equal nahi.

**Example se samjho:** Same-type IDs compare karne ke liye === useful hai. Do independent arrays ke elements same hon tab bhi reference equality false ho sakti hai; NaN ka separate check karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q032

**How is Object.is different from ===?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Object.is treats NaN as equal to NaN and distinguishes +0 from -0. Both compare object identities rather than deep contents.

**Why it matters / practical detail:** Object.is is particularly useful when a state-change comparison should notice signed zero or treat repeated NaN as unchanged. It still does not perform recursive equality.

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

**Example se samjho:** State comparison mein repeated NaN ko same aur +0/-0 ko different treat karna ho toh Object.is ka use ho sakta hai. Deep compare phir bhi alag algorithm hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q033

**What equality algorithm does Set use?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** SameValueZero considers NaN equal to itself and both signed zeros equal. Objects still match by identity, not by structure.

**Why it matters / practical detail:** A Set deduplicates two occurrences of NaN and both zero signs, but two separately constructed user records remain two values. Deduplicate records by a stable ID instead of inserting fresh objects directly.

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

**Example se samjho:** Set NaN ko duplicate maan lega, par same fields wale do fresh user objects alag rahenge. Records ke liye stable id se deduplicate karna better hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q034

**Which values become false in boolean conversion?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** False, undefined, null, zero (including -0), 0n, NaN and the empty string are falsy. Ordinary objects are truthy; document.all is a historical browser exception.

**Why it matters / practical detail:** Falsy checks are useful for default control flow only when all falsy values have the same meaning. A blank string, zero and false are distinct meaningful inputs in many forms.

**Hinglish:** false, null, undefined, numeric zero, 0n, NaN aur empty string falsy hain. Normal objects truthy hote hain; document.all legacy exception hai.

**Example se samjho:** Falsy checks tabhi use karo jab zero, false aur blank string sabko missing treat karna ho. Form fields mein inki meaning separate ho sakti hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q035

**How does + choose concatenation or arithmetic?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It converts both operands to primitives. A string operand then selects concatenation; otherwise numeric arithmetic applies, with Number and BigInt mixing forbidden.

**Why it matters / practical detail:** A text input returns a string; adding it to a numeric amount may concatenate rather than total the values. Convert and validate the string first when a numeric calculation is intended.

**Hinglish:** Plus operator pehle primitive conversion karta hai. Koi operand string hai toh concatenation, otherwise numeric addition; BigInt aur Number mixing error deta hai.

**Example se samjho:** Form se amount string mil sakta hai. Number ke saath + karne se total ki jagah concatenation ho sakti hai, pehle numeric conversion validate karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q036

**Why does Number.isNaN differ from isNaN?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Number.isNaN is true only for the actual numeric NaN value. Global isNaN first coerces the argument to number, which can turn nonnumeric strings into NaN.

**Why it matters / practical detail:** Global isNaN is misleading for a user-provided string because it answers whether coercion leads to NaN. Parse and deliberately validate the result rather than conflating original type with conversion success.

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

**Example se samjho:** Global isNaN input ko pehle number banata hai. Number.isNaN actual NaN identify karta hai, isliye pehle conversion policy decide karo aur phir result check karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q037

**Why is parseInt('42px', 10) not Number('42px')?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** parseInt consumes a valid prefix for the requested radix; Number requires the whole string to represent a number after whitespace handling.

**Why it matters / practical detail:** Use prefix parsing when the accepted input has a numeric value followed by meaningful units; use strict Number conversion when the entire field must be numeric. A parser that accepts a prefix can otherwise hide an invalid suffix.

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

**Example se samjho:** 42px mein numeric prefix nikalna intentional ho toh parseInt useful hai. Strict numeric field mein suffix silently ignore karna bug ho sakta hai, Number se poora input validate karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q038

**Why specify a radix to parseInt?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** The radix expresses the intended digit base and avoids accidental handling of prefixed strings. For decimal input use 10.

**Why it matters / practical detail:** A radix tells the reader whether the code accepts decimal or hexadecimal text rather than assuming inferred parsing. For binary input choose radix 2 and separately validate all digits if the entire string must be accepted.

**Hinglish:** Radix parsing ka base explicitly batata hai. parseInt('10', 2) ka result 2 hai aur radix 10 decimal intention clear karta hai.

**Example se samjho:** Radix se expected base clear hota hai, jaise decimal 10 ya binary 2. parseInt valid prefix par ruk sakta hai, isliye complete digits validation kabhi zaroori hai.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q039

**How do Number and parseFloat handle empty strings?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Number trims an empty string and produces zero. parseFloat does not find a numeric prefix and returns NaN.

**Why it matters / practical detail:** A required amount left blank should be rejected before converting with Number, because whitespace can otherwise become zero. parseFloat is not a substitute for checking the entire input either.

**Hinglish:** Number empty ya whitespace-only string ko zero karta hai. parseFloat ko valid number prefix na mile toh NaN deta hai.

**Example se samjho:** Required amount blank ho toh Number use karne se pehle blank check karo, kyunki empty string zero ban jaati hai. parseFloat bhi strict validation nahi karta.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q040

**What determines object-to-primitive conversion?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Symbol.toPrimitive can supply a primitive for a requested hint; otherwise valueOf and toString are tried in a hint-dependent order. Returning only objects ultimately throws TypeError.

**Why it matters / practical detail:** A date or custom money object can provide different primitive representations for different hints. Avoid assuming plus or comparison will call the same hook in the same way.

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

**Example se samjho:** Date ya custom object hint ke hisab se primitive value de sakta hai. + aur other conversion mein valueOf/toString ka sequence assume karne ke bajaye actual hint dekho.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q041

**Can you concatenate a Symbol implicitly?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Ordinary string concatenation with a symbol may throw TypeError. String(symbol) explicitly produces its descriptive string; this distinction prevents accidental coercion.

**Why it matters / practical detail:** A symbol can safely serve as an object key without colliding with ordinary strings, but logging it through implicit interpolation can require care. Use String(symbol) when a descriptive label is intended.

**Hinglish:** Symbol ko implicit string concatenation mein convert karne par TypeError aa sakta hai. Explicit String(symbol) description-based representation deta hai.

**Example se samjho:** Symbol unique key ban sakta hai, par string concatenation mein implicit conversion error de sakti hai. Log ke liye explicit String(symbol) use karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q042

**Why do identical-looking objects compare unequal?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Each object creation creates a separate identity. Compare selected fields or an explicit deep equality algorithm when content comparison is required.

**Why it matters / practical detail:** Reference equality is useful to notice whether immutable state has been replaced. For business equality, decide which fields matter, how nested values compare, and whether ordering is significant.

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

**Example se samjho:** Reference equality immutable update detect karne mein helpful hai. Business data compare karte waqt relevant fields, nested values aur order ka contract define karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q043

**What does loose equality do for null and undefined?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** They compare equal with ==, but neither equals other primitive values by this special rule. For ordinary application code use explicit conditions or ===.

**Why it matters / practical detail:** A deliberate value == null test can check both null and undefined in ordinary cases, but unrelated loose comparisons introduce more coercion rules. Make that narrow intent explicit for maintainers.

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

**Example se samjho:** value == null intentionally null aur undefined dono check kar sakta hai. Baaki loose equality mein complex coercion hoti hai, narrow intent clear rakho.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q044

**What is special about BigInt and Number arithmetic?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Mixed arithmetic throws rather than silently narrowing precision. Explicitly convert based on range requirements; relational and loose equality comparisons have separate rules.

**Why it matters / practical detail:** For counters exceeding the safe integer range, keep all arithmetic operands in BigInt. Converting BigInt to Number can lose integer precision, while converting a fractional Number to BigInt throws.

**Hinglish:** BigInt exact integers represent karta hai, Number floating-point. Arithmetic mein dono ko direct mix nahi kar sakte; conversion precision ke saath choose karo.

**Example se samjho:** Bade integer counter mein operands BigInt rakho. Number mein convert karne par precision loss ho sakta hai aur fractional Number ko BigInt banana valid nahi.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q045

**How does an empty array become zero in arithmetic?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Array-to-primitive conversion normally produces an empty string, then numeric conversion yields zero. This explains coercion but isn't a recommended coding technique.

**Why it matters / practical detail:** Relying on [] coercing to zero makes numeric transformations difficult to understand and may accidentally accept malformed input. Check array shape and numeric types before performing arithmetic.

**Hinglish:** Empty array primitive conversion mein empty string ban sakta hai, jo numeric conversion mein zero hai. Isi wajah se subtraction jaise operations surprising lag sakte hain.

**Example se samjho:** [] ka zero ban jaana language coercion rule hai, validation strategy nahi. Numeric calculation mein array galti se aa jaye toh explicitly reject karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q046

**Why does Boolean([]) return true?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** Array values are objects, and ordinary objects are truthy even if they have length zero. Test length explicitly.

**Why it matters / practical detail:** An empty results list is still truthy, so a UI that checks only if (results) may hide its empty-state message. Use results.length to distinguish an empty list from a populated one.

**Hinglish:** Array object hai, aur empty object bhi truthy hota hai. Empty check ke liye length === 0 use karo.

**Example se samjho:** Empty list bhi truthy hoti hai. UI mein no results dikhana hai toh results.length check karo, sirf if(results) se empty case nahi milega.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q047

**What is a wrapper object?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Object(3) or new Number(3) makes an object holding a primitive value internally. It is truthy and not strictly equal to 3; prefer primitives for ordinary data.

**Why it matters / practical detail:** A Boolean wrapper around false is itself an object and therefore truthy. Avoid wrapper constructors when the intent is a primitive boolean or number.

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

**Example se samjho:** new Boolean(false) object banata hai aur conditional mein truthy hoga. Ordinary data ke liye Boolean(value) ya primitive literal use karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q048

**How can custom coercion become a security concern?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** Coercion can invoke user-controlled methods and getters, leading to side effects or exceptions. Validate external data and avoid assuming object conversion is pure.

**Why it matters / practical detail:** If a value comes from an extensible plugin, simply converting it to a string can execute code on that object. Restrict accepted input types when the operation must not cause unexpected behavior.

**Hinglish:** Untrusted object ka custom conversion hook code chala sakta hai. Implicit stringification aur comparison se pehle input ko trusted plain values tak restrict karo.

**Example se samjho:** Untrusted plugin object ko string banane par uska custom conversion code chal sakta hai. Jahan pure conversion expected ho, accepted value types pehle restrict karo.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)
