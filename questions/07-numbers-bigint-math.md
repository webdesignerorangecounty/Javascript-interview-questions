# Numbers Bigint Math

Practice explaining the answer before uncovering it. See [all topics](../README.md#interview-theory).

- [Q151 · Why does 0.1 + 0.2 differ from 0.3?](#q151)
- [Q152 · When is Number.EPSILON useful?](#q152)
- [Q153 · What makes a safe integer?](#q153)
- [Q154 · What happens to a Number beyond the safe range?](#q154)
- [Q155 · How can signed zero be detected?](#q155)
- [Q156 · What does Number.isFinite reject?](#q156)
- [Q157 · What happens when BigInt values are divided?](#q157)
- [Q158 · Can Math functions consume BigInt directly?](#q158)
- [Q159 · Why should money not be stored as floating-point major units?](#q159)
- [Q160 · How do remainder and mathematical modulo differ with negative dividends?](#q160)
- [Q161 · What is the difference between Math.floor and Math.trunc?](#q161)
- [Q162 · Why avoid bitwise operators for large integer arithmetic?](#q162)
- [Q163 · What does >>> accomplish?](#q163)
- [Q164 · Why is Math.random inappropriate for secret tokens?](#q164)
- [Q165 · How can inclusive random integer ranges avoid a common off-by-one?](#q165)
- [Q166 · Why doesn't Number.prototype.toFixed solve financial precision?](#q166)

## Q151

**Why does 0.1 + 0.2 differ from 0.3?**

Level: Beginner

<details><summary>Interview answer</summary>

Binary floating-point cannot represent all decimal fractions exactly. The sum and 0.3 round to nearby but different representable numbers.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q152

**When is Number.EPSILON useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

It represents the spacing between 1 and the next representable number greater than 1. Relative or scale-aware comparisons are usually better than a fixed epsilon for arbitrary magnitudes.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q153

**What makes a safe integer?**

Level: Beginner

<details><summary>Interview answer</summary>

An integer in the inclusive range between -(2^53-1) and 2^53-1, where Number can represent consecutive integers exactly.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q154

**What happens to a Number beyond the safe range?**

Level: Intermediate

<details><summary>Interview answer</summary>

Some distinct integer values round to the same Number, making exact counting or identifiers unsafe. Consider BigInt or strings instead.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q155

**How can signed zero be detected?**

Level: Intermediate

<details><summary>Interview answer</summary>

Object.is(x, -0) distinguishes it. Division by zero also exposes the sign in Infinity, but Object.is is clearer.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q156

**What does Number.isFinite reject?**

Level: Intermediate

<details><summary>Interview answer</summary>

It accepts only finite Number values; Infinity, -Infinity, NaN and nonnumbers return false. Global isFinite coerces first.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q157

**What happens when BigInt values are divided?**

Level: Intermediate

<details><summary>Interview answer</summary>

Integer division truncates toward zero. Use Number arithmetic or rational representations if fractional results are required.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q158

**Can Math functions consume BigInt directly?**

Level: Intermediate

<details><summary>Interview answer</summary>

Most Math operations expect Number and throw for BigInt. Use appropriate BigInt arithmetic or explicit safe conversions.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q159

**Why should money not be stored as floating-point major units?**

Level: Intermediate

<details><summary>Interview answer</summary>

Fractions such as 0.1 can produce rounding errors across calculations. Integer minor units or a decimal library with explicit rounding are often safer.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q160

**How do remainder and mathematical modulo differ with negative dividends?**

Level: Intermediate

<details><summary>Interview answer</summary>

JavaScript % is remainder with sign following the dividend. For positive modulus m, ((x % m) + m) % m provides a nonnegative modulo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q161

**What is the difference between Math.floor and Math.trunc?**

Level: Intermediate

<details><summary>Interview answer</summary>

Floor rounds toward negative infinity while trunc removes the fractional portion toward zero. They differ for negative nonintegers.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q162

**Why avoid bitwise operators for large integer arithmetic?**

Level: Intermediate

<details><summary>Interview answer</summary>

Number bitwise operations generally convert to 32-bit integer representations, discarding high bits. BigInt supports arbitrary-width bitwise operations with different constraints.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q163

**What does >>> accomplish?**

Level: Intermediate

<details><summary>Interview answer</summary>

Unsigned right shift interprets a Number's 32-bit representation as unsigned and inserts zero bits. BigInt does not define this unsigned shift.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q164

**Why is Math.random inappropriate for secret tokens?**

Level: Intermediate

<details><summary>Interview answer</summary>

It is not specified as cryptographically secure. Use Web Crypto getRandomValues or crypto.randomUUID where suitable.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q165

**How can inclusive random integer ranges avoid a common off-by-one?**

Level: Intermediate

<details><summary>Interview answer</summary>

For a small ordinary range, floor(random*(max-min+1))+min gives min through max. Use cryptographic random and unbiased rejection sampling when security matters.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q166

**Why doesn't Number.prototype.toFixed solve financial precision?**

Level: Advanced

<details><summary>Interview answer</summary>

It formats an already rounded binary value and returns a string. It does not make earlier floating-point computations exact.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)
