# Check Power of Two (O(1))

**Level:** Beginner · **Topics:** Bit Manipulation, Math

## Task

Return true if `n` is a positive power of 2 using bit operations. Implement `isPowerOfTwo(n)` and export `{ isPowerOfTwo }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Input is a Number safe integer; BigInt avoids truncating the bitwise operation to 32 bits.

## Start

1. Open [starter code](../starter/check-power-of-two-o-1.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-power-of-two-o-1 starter` from the repository root.
4. Review the [sample solution](../solution/check-power-of-two-o-1.cjs) and compare approaches.

## Solution explained

**English:** Convert a positive safe integer to BigInt and test whether clearing the lowest set bit leaves zero.

## Example

```js
[isPowerOfTwo(1), isPowerOfTwo(16), isPowerOfTwo(3), isPowerOfTwo(0)];
```

Expected output:

```text
[true,true,false,false]
```

## Full sample solution

```js
function isPowerOfTwo(n) {
  if (!Number.isSafeInteger(n) || n <= 0) return false;
  const x = BigInt(n);
  return (x & (x - 1n)) === 0n;
}

module.exports = { isPowerOfTwo };
```

## Fixture contract

- **Standard example case**

  ```js
  return [isPowerOfTwo(1), isPowerOfTwo(16), isPowerOfTwo(3), isPowerOfTwo(0)];
  ```

  Expected: `[true,true,false,false]`

- **Alternate test case**

  ```js
  return isPowerOfTwo(-4);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isPowerOfTwo(1024);
  ```

  Expected: `true`

- **Additional boundary regression**

  ```js
  return [
    isPowerOfTwo(2 ** 40),
    isPowerOfTwo(2 ** 40 + 1),
    isPowerOfTwo(1.5),
    isPowerOfTwo(2 ** 53),
  ];
  ```

  Expected: `[true,false,false,false]`

**Hinglish:** Power-of-two mein exactly ek set bit. BigInt x & (x-1n) zero test 32-bit Number truncation avoid karta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
