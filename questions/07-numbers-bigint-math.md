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

**Why it matters / practical detail:** Binary floating point cannot encode every decimal fraction exactly, so each operand and operation can be rounded. Use decimal-aware arithmetic or a suitable tolerance when comparing quantities measured in fractional units.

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

**Example se samjho:** Binary floating-point mein 0.1 aur 0.2 exactly store nahi hote. Comparison ke liye appropriate tolerance ya decimal-aware arithmetic use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q152

**When is Number.EPSILON useful?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It represents the spacing between 1 and the next representable number greater than 1. Relative or scale-aware comparisons are usually better than a fixed epsilon for arbitrary magnitudes.

**Why it matters / practical detail:** EPSILON is the distance from one to the next representable Number, not a universal threshold. Scale the comparison tolerance to the magnitude and error requirements of the calculation.

**Hinglish:** Number.EPSILON 1 ke aas-paas representable numbers ka gap hai. Approx comparison mein magnitude ke hisab se tolerance choose karo.

**Example se samjho:** EPSILON 1 ke aas-paas representable gap hai, har number range ka fixed tolerance nahi. Magnitude aur business precision ke hisab se tolerance choose karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q153

**What makes a safe integer?**

Level: Beginner

<details><summary>Interview answer</summary>

**English:** An integer in the inclusive range between -(2^53-1) and 2^53-1, where Number can represent consecutive integers exactly.

**Why it matters / practical detail:** Within the safe integer range, each integer has a distinct Number representation. A round-trip through arithmetic or serialization can still be unreliable when inputs or intermediate sums exceed that range.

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

**Example se samjho:** Safe range mein distinct integer values accurately represent hoti hain. Inputs ya intermediate result range cross kare toh precision risk check karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q154

**What happens to a Number beyond the safe range?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Some distinct integer values round to the same Number, making exact counting or identifiers unsafe. Consider BigInt or strings instead.

**Why it matters / practical detail:** Beyond the safe range, consecutive mathematical integers can map to the same floating-point Number. Large database IDs should remain exact strings or BigInt instead of being converted to Number.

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

**Example se samjho:** Bahut bade consecutive IDs Number mein same ho sakte hain. Large database identifiers ko exact string ya BigInt mein rakho.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q155

**How can signed zero be detected?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Object.is(x, -0) distinguishes it. Division by zero also exposes the sign in Infinity, but Object.is is clearer.

**Why it matters / practical detail:** Object.is distinguishes -0 from +0, and reciprocals produce opposite infinities. Ordinary strict equality cannot distinguish the signs; the distinction matters in numerical code that preserves directional limits.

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

**Example se samjho:** -0 aur +0 === mein equal hain, Object.is mein different. Reciprocal ka sign alag hota hai; numerical direction-sensitive calculations mein relevant hai.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q156

**What does Number.isFinite reject?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It accepts only finite Number values; Infinity, -Infinity, NaN and nonnumbers return false. Global isFinite coerces first.

**Why it matters / practical detail:** Number.isFinite rejects strings, infinities, NaN and other non-number types without coercion. After accepting a text input, perform explicit conversion and then finite checking.

**Hinglish:** Number.isFinite actual finite numbers accept karta hai, Infinity, NaN aur numeric strings reject; global isFinite coercion karta hai.

**Example se samjho:** Number.isFinite numeric strings ko accept nahi karta. Text input pehle explicitly convert karo aur phir finite numeric value validate karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q157

**What happens when BigInt values are divided?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Integer division truncates toward zero. Use Number arithmetic or rational representations if fractional results are required.

**Why it matters / practical detail:** BigInt division truncates toward zero rather than returning a fractional result. To retain a rational amount, represent numerator and denominator explicitly or use a decimal library.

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

**Example se samjho:** BigInt division mein fractional part zero ki taraf truncate hota hai. Exact fractional value chahiye toh rational representation ya decimal arithmetic use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q158

**Can Math functions consume BigInt directly?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Most Math operations expect Number and throw for BigInt. Use appropriate BigInt arithmetic or explicit safe conversions.

**Why it matters / practical detail:** Math.max, Math.round and other Math functions generally operate on Number rather than BigInt. Compare and perform integer arithmetic directly when preserving large exact integers is required.

**Hinglish:** Math methods BigInt accept nahi karte; explicit Number conversion precision lose kar sakti hai. Integer algorithm ya BigInt operations use karo.

**Example se samjho:** Math methods BigInt directly accept nahi karte. Large exact integers compare ya calculate karne ke liye BigInt operators use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q159

**Why should money not be stored as floating-point major units?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Fractions such as 0.1 can produce rounding errors across calculations. Integer minor units or a decimal library with explicit rounding are often safer.

**Why it matters / practical detail:** Store money in minor units where the currency supports a fixed scale, or use a decimal representation with an explicit rounding rule. Tax and currency conversion can still require carefully specified rounding.

**Hinglish:** Floating-point currency totals rounding errors accumulate kar sakte hain. Smallest units jaise paise integers mein store karo aur rounding policy explicit rakho.

**Example se samjho:** Money ko paise jaise minor units ya decimal value mein rakho. Tax/currency conversion ke rounding rules explicit hone chahiye, float accuracy assume mat karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q160

**How do remainder and mathematical modulo differ with negative dividends?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** JavaScript % is remainder with sign following the dividend. For positive modulus m, ((x % m) + m) % m provides a nonnegative modulo.

**Why it matters / practical detail:** The remainder operator keeps the dividend's sign, which can produce a negative cyclic index. A normalized modulo expression can keep indexes within zero to modulus minus one.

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

**Example se samjho:** Negative dividend ke saath remainder negative aa sakta hai. Circular index ke liye normalized modulo use karo taaki index valid range mein rahe.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q161

**What is the difference between Math.floor and Math.trunc?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Floor rounds toward negative infinity while trunc removes the fractional portion toward zero. They differ for negative nonintegers.

**Why it matters / practical detail:** With negative fractions, floor moves toward negative infinity while trunc removes the fractional part toward zero. This matters when calculating buckets or rounding offsets below zero.

**Hinglish:** floor neeche integer ki taraf round karta hai, trunc zero ki taraf. Negative -2.7 par floor -3 aur trunc -2 hoga.

**Example se samjho:** Negative fraction mein floor neeche wale integer par jaata hai, trunc zero ki taraf fractional part remove karta hai. Negative buckets mein farq padega.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q162

**Why avoid bitwise operators for large integer arithmetic?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Number bitwise operations generally convert to 32-bit integer representations, discarding high bits. BigInt supports arbitrary-width bitwise operations with different constraints.

**Why it matters / practical detail:** Number bitwise operations convert operands to 32-bit representations, discarding high bits. A large ID or file length can become corrupted if bitwise shortcuts replace ordinary arithmetic.

**Hinglish:** Number bitwise operations operands ko 32-bit representation tak convert karte hain. Large integer bits lose ho sakte hain; BigInt operations suitable ho sakte hain.

**Example se samjho:** Number bitwise operation 32-bit conversion karta hai, large data ke high bits lose ho sakte hain. Large IDs ke liye normal arithmetic use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q163

**What does >>> accomplish?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** Unsigned right shift interprets a Number's 32-bit representation as unsigned and inserts zero bits. BigInt does not define this unsigned shift.

**Why it matters / practical detail:** Unsigned right shift can reinterpret the result as an unsigned 32-bit value after shifting. It is useful for bit operations but not a general conversion for arbitrary-size integers.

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

**Example se samjho:** >>> unsigned 32-bit shift karta hai; large arbitrary integer ko safely unsigned banane ka generic method nahi hai.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q164

**Why is Math.random inappropriate for secret tokens?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** It is not specified as cryptographically secure. Use Web Crypto getRandomValues or crypto.randomUUID where suitable.

**Why it matters / practical detail:** Math.random prioritizes ordinary randomness, not unpredictability against an observer. For security-sensitive tokens use an appropriate cryptographic random API and a carefully chosen encoding.

**Hinglish:** Math.random cryptographic unpredictability guarantee nahi karta. Secret tokens ke liye host secure random API jaise crypto.getRandomValues use karo.

**Example se samjho:** Math.random secret token ke liye cryptographically secure nahi. Security-sensitive random bytes ke liye platform ka crypto API use karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q165

**How can inclusive random integer ranges avoid a common off-by-one?**

Level: Intermediate

<details><summary>Interview answer</summary>

**English:** For a small ordinary range, floor(random*(max-min+1))+min gives min through max. Use cryptographic random and unbiased rejection sampling when security matters.

**Why it matters / practical detail:** For inclusive endpoints, the width must account for the extra endpoint; using rounding instead of floor can bias boundary values. Test low and high limits separately.

**Hinglish:** Inclusive integer range mein min aur max dono count karne ke liye floor(random*(max-min+1))+min, reasonable numeric bounds ke andar use karo.

**Example se samjho:** Inclusive range ka width high-low+1 hota hai. Math.round use karne par endpoint distribution bias ho sakta hai; floor aur correct width choose karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)

---

## Q166

**Why doesn't Number.prototype.toFixed solve financial precision?**

Level: Advanced

<details><summary>Interview answer</summary>

**English:** It formats an already rounded binary value and returns a string. It does not make earlier floating-point computations exact.

**Why it matters / practical detail:** ToFixed rounds the already approximated binary Number and returns a string for presentation. It does not repair earlier arithmetic precision loss or provide a complete currency rounding policy.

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

**Example se samjho:** toFixed existing approximate number ko rounded string banata hai. Pehle hui floating-point precision loss recover nahi hoti; money rules separately define karo.

</details>

[Back to chapter](#numbers-bigint-math) · [All topics](../README.md#interview-theory)
