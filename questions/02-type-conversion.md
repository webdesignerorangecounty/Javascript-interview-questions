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

Operands must have the same type; primitives compare by the corresponding value rules, objects by identity. Number NaN is unequal to itself and signed zero values compare equal.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q032

**How is Object.is different from ===?**

Level: Intermediate

<details><summary>Interview answer</summary>

Object.is treats NaN as equal to NaN and distinguishes +0 from -0. Both compare object identities rather than deep contents.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q033

**What equality algorithm does Set use?**

Level: Intermediate

<details><summary>Interview answer</summary>

SameValueZero considers NaN equal to itself and both signed zeros equal. Objects still match by identity, not by structure.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q034

**Which values become false in boolean conversion?**

Level: Beginner

<details><summary>Interview answer</summary>

False, undefined, null, zero (including -0), 0n, NaN and the empty string are falsy. Ordinary objects are truthy; document.all is a historical browser exception.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q035

**How does + choose concatenation or arithmetic?**

Level: Intermediate

<details><summary>Interview answer</summary>

It converts both operands to primitives. A string operand then selects concatenation; otherwise numeric arithmetic applies, with Number and BigInt mixing forbidden.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q036

**Why does Number.isNaN differ from isNaN?**

Level: Intermediate

<details><summary>Interview answer</summary>

Number.isNaN is true only for the actual numeric NaN value. Global isNaN first coerces the argument to number, which can turn nonnumeric strings into NaN.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q037

**Why is parseInt('42px', 10) not Number('42px')?**

Level: Beginner

<details><summary>Interview answer</summary>

parseInt consumes a valid prefix for the requested radix; Number requires the whole string to represent a number after whitespace handling.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q038

**Why specify a radix to parseInt?**

Level: Intermediate

<details><summary>Interview answer</summary>

The radix expresses the intended digit base and avoids accidental handling of prefixed strings. For decimal input use 10.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q039

**How do Number and parseFloat handle empty strings?**

Level: Intermediate

<details><summary>Interview answer</summary>

Number trims an empty string and produces zero. parseFloat does not find a numeric prefix and returns NaN.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q040

**What determines object-to-primitive conversion?**

Level: Advanced

<details><summary>Interview answer</summary>

Symbol.toPrimitive can supply a primitive for a requested hint; otherwise valueOf and toString are tried in a hint-dependent order. Returning only objects ultimately throws TypeError.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q041

**Can you concatenate a Symbol implicitly?**

Level: Intermediate

<details><summary>Interview answer</summary>

Ordinary string concatenation with a symbol may throw TypeError. String(symbol) explicitly produces its descriptive string; this distinction prevents accidental coercion.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q042

**Why do identical-looking objects compare unequal?**

Level: Intermediate

<details><summary>Interview answer</summary>

Each object creation creates a separate identity. Compare selected fields or an explicit deep equality algorithm when content comparison is required.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q043

**What does loose equality do for null and undefined?**

Level: Intermediate

<details><summary>Interview answer</summary>

They compare equal with ==, but neither equals other primitive values by this special rule. For ordinary application code use explicit conditions or ===.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q044

**What is special about BigInt and Number arithmetic?**

Level: Advanced

<details><summary>Interview answer</summary>

Mixed arithmetic throws rather than silently narrowing precision. Explicitly convert based on range requirements; relational and loose equality comparisons have separate rules.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q045

**How does an empty array become zero in arithmetic?**

Level: Intermediate

<details><summary>Interview answer</summary>

Array-to-primitive conversion normally produces an empty string, then numeric conversion yields zero. This explains coercion but isn't a recommended coding technique.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q046

**Why does Boolean([]) return true?**

Level: Beginner

<details><summary>Interview answer</summary>

Array values are objects, and ordinary objects are truthy even if they have length zero. Test length explicitly.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q047

**What is a wrapper object?**

Level: Intermediate

<details><summary>Interview answer</summary>

Object(3) or new Number(3) makes an object holding a primitive value internally. It is truthy and not strictly equal to 3; prefer primitives for ordinary data.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)

---

## Q048

**How can custom coercion become a security concern?**

Level: Advanced

<details><summary>Interview answer</summary>

Coercion can invoke user-controlled methods and getters, leading to side effects or exceptions. Validate external data and avoid assuming object conversion is pure.

</details>

[Back to chapter](#type-conversion) · [All topics](../README.md#interview-theory)
