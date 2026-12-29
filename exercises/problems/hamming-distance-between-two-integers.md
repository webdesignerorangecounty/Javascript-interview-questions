# Hamming Distance Between Two Integers

**Level:** Beginner · **Topics:** Bit Manipulation

## Task

Count differing bit positions between integers `x` and `y`. Implement `hammingDistance(x, y)` and export `{ hammingDistance }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/hamming-distance-between-two-integers.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs hamming-distance-between-two-integers starter` from the repository root.
4. Review the [sample solution](../solution/hamming-distance-between-two-integers.cjs) and compare approaches.

## Solution explained

**English:** XOR two bounded integers, then count set bits representing differing positions.

## Example

```js
hammingDistance(1, 4);
```

Expected output:

```text
2
```

## Full sample solution

```js
function hammingDistance(x, y) {
  let v = x ^ y,
    c = 0;
  while (v > 0) {
    c += v & 1;
    v >>>= 1;
  }
  return c;
}

module.exports = { hammingDistance };
```

## Fixture contract

- **Standard example case**

  ```js
  return hammingDistance(1, 4);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return hammingDistance(3, 1);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return hammingDistance(5, 5);
  ```

  Expected: `0`

**Hinglish:** Different bit par XOR 1 deta hai. Set-bit count Hamming distance, 32-bit domain constraint.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
