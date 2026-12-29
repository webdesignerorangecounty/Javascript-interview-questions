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

**English:** Binary floating-point cannot represent all decimal fractions exactly. The sum and 0.3 round to nearby but different representable numbers.

**Runnable illustration — Floating rounding formatting**

```js
return [0.1 + 0.2 === 0.3, (0.1 + 0.2).toFixed(2)];
```

**Expected JSON:**

```json
[false,"0.30"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o057)

**Hinglish:** Number binary floating-point use karta hai, decimal 0.1 aur 0.2 exactly represent nahi hote. Addition mein chhota rounding difference aa sakta hai.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q152

**When is Number.EPSILON useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It represents the spacing between 1 and the next representable number greater than 1. Relative or scale-aware comparisons are usually better than a fixed epsilon for arbitrary magnitudes.

**Hinglish:** Number.EPSILON 1 ke aas-paas representable numbers ka gap hai. Approx comparison mein magnitude ke hisab se tolerance choose karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q153

**What makes a safe integer?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** An integer in the inclusive range between -(2^53-1) and 2^53-1, where Number can represent consecutive integers exactly.

**Runnable illustration — Safe integer boundary**

```js
const n = Number.MAX_SAFE_INTEGER;
return [n + 1 === n + 2, Number.isSafeInteger(n), Number.isSafeInteger(n + 1)];
```

**Expected JSON:**

```json
[true,true,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o052)

**Hinglish:** Safe integer Number range -(2^53-1) se +(2^53-1) tak hai, jahan integers ki exact representation distinguish hoti hai.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q154

**What happens to a Number beyond the safe range?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Some distinct integer values round to the same Number, making exact counting or identifiers unsafe. Consider BigInt or strings instead.

**Runnable illustration — Safe integer boundary**

```js
const n = Number.MAX_SAFE_INTEGER;
return [n + 1 === n + 2, Number.isSafeInteger(n), Number.isSafeInteger(n + 1)];
```

**Expected JSON:**

```json
[true,true,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o052)

**Hinglish:** Safe range ke bahar adjacent integer values same Number tak round ho sakti hain. Exact large integer ke liye BigInt use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q155

**How can signed zero be detected?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Object.is(x, -0) distinguishes it. Division by zero also exposes the sign in Infinity, but Object.is is clearer.

**Runnable illustration — Object.is signed zero**

```js
return [0 === -0, Object.is(0, -0), Object.is(NaN, NaN), NaN === NaN];
```

**Expected JSON:**

```json
[true,false,true,false]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o050)

**Hinglish:** Object.is(value,-0) negative zero detect karta hai, normal === nahi. 1/-0 negative Infinity bhi deta hai.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q156

**What does Number.isFinite reject?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It accepts only finite Number values; Infinity, -Infinity, NaN and nonnumbers return false. Global isFinite coerces first.

**Hinglish:** Number.isFinite actual finite numbers accept karta hai, Infinity, NaN aur numeric strings reject; global isFinite coercion karta hai.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q157

**What happens when BigInt values are divided?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Integer division truncates toward zero. Use Number arithmetic or rational representations if fractional results are required.

**Runnable illustration — BigInt quotient and remainder**

```js
return [String(-11n / 4n), String(-11n % 4n)];
```

**Expected JSON:**

```json
["-2","-3"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o053)

**Hinglish:** BigInt division fractional part truncate karke integer deta hai; 5n/2n ka 2n. Zero divisor RangeError deta hai.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q158

**Can Math functions consume BigInt directly?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Most Math operations expect Number and throw for BigInt. Use appropriate BigInt arithmetic or explicit safe conversions.

**Hinglish:** Math methods BigInt accept nahi karte; explicit Number conversion precision lose kar sakti hai. Integer algorithm ya BigInt operations use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q159

**Why should money not be stored as floating-point major units?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Fractions such as 0.1 can produce rounding errors across calculations. Integer minor units or a decimal library with explicit rounding are often safer.

**Hinglish:** Floating-point currency totals rounding errors accumulate kar sakte hain. Smallest units jaise paise integers mein store karo aur rounding policy explicit rakho.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q160

**How do remainder and mathematical modulo differ with negative dividends?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** JavaScript % is remainder with sign following the dividend. For positive modulus m, ((x % m) + m) % m provides a nonnegative modulo.

**Runnable illustration — Signed modulo correction**

```js
const n = -13,
  m = 5;
return [n % m, ((n % m) + m) % m];
```

**Expected JSON:**

```json
[-3,2]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o055)

**Hinglish:** JS % remainder ka sign dividend se aata hai. Positive m ke saath ((n % m)+m)%m mathematical nonnegative modulo deta hai.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q161

**What is the difference between Math.floor and Math.trunc?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Floor rounds toward negative infinity while trunc removes the fractional portion toward zero. They differ for negative nonintegers.

**Hinglish:** floor neeche integer ki taraf round karta hai, trunc zero ki taraf. Negative -2.7 par floor -3 aur trunc -2 hoga.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q162

**Why avoid bitwise operators for large integer arithmetic?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Number bitwise operations generally convert to 32-bit integer representations, discarding high bits. BigInt supports arbitrary-width bitwise operations with different constraints.

**Hinglish:** Number bitwise operations operands ko 32-bit representation tak convert karte hain. Large integer bits lose ho sakte hain; BigInt operations suitable ho sakte hain.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q163

**What does >>> accomplish?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Unsigned right shift interprets a Number's 32-bit representation as unsigned and inserts zero bits. BigInt does not define this unsigned shift.

**Runnable illustration — Unsigned shift**

```js
return [-2 >> 1, -2 >>> 1];
```

**Expected JSON:**

```json
[-1,2147483647]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o056)

**Hinglish:** Unsigned right shift Number ko unsigned 32-bit representation mein shift karta hai aur left bits zero fill karta hai. BigInt ke liye >>> nahi.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q164

**Why is Math.random inappropriate for secret tokens?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It is not specified as cryptographically secure. Use Web Crypto getRandomValues or crypto.randomUUID where suitable.

**Hinglish:** Math.random cryptographic unpredictability guarantee nahi karta. Secret tokens ke liye host secure random API jaise crypto.getRandomValues use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q165

**How can inclusive random integer ranges avoid a common off-by-one?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** For a small ordinary range, floor(random*(max-min+1))+min gives min through max. Use cryptographic random and unbiased rejection sampling when security matters.

**Hinglish:** Inclusive integer range mein min aur max dono count karne ke liye floor(random*(max-min+1))+min, reasonable numeric bounds ke andar use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q166

**Why doesn't Number.prototype.toFixed solve financial precision?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It formats an already rounded binary value and returns a string. It does not make earlier floating-point computations exact.

**Runnable illustration — Floating rounding formatting**

```js
return [0.1 + 0.2 === 0.3, (0.1 + 0.2).toFixed(2)];
```

**Expected JSON:**

```json
[false,"0.30"]
```

[Trace and bilingual reasoning](../output-prediction/README.md#o057)

**Hinglish:** toFixed rounded text return karta hai, underlying binary representation aur earlier arithmetic errors fix nahi karta. Exact units/decimal arithmetic use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)
