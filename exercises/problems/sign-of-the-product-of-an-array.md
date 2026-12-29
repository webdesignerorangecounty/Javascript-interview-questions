# Sign of the Product of an Array

**Level:** Beginner · **Topics:** Math, Arrays

## Task

Return `1`, `-1`, or `0` for product sign without overflowing. Implement `arraySign(nums)` and export `{ arraySign }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/sign-of-the-product-of-an-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sign-of-the-product-of-an-array starter` from the repository root.
4. Review the [sample solution](../solution/sign-of-the-product-of-an-array.cjs) and compare approaches.

## Solution explained

**English:** Track sign through negatives and return zero immediately if any zero occurs.

## Example

```js
[
  arraySign([-1, -2, -3, -4, 3, 2, 1]),
  arraySign([1, 5, 0, 2, -3]),
  arraySign([-1, 1, -1, 1, -1]),
];
```

Expected output:

```text
[1,0,-1]
```

## Full sample solution

```js
function arraySign(nums) {
  let s = 1;
  for (const n of nums) {
    if (n === 0) return 0;
    if (n < 0) s = -s;
  }
  return s;
}

module.exports = { arraySign };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    arraySign([-1, -2, -3, -4, 3, 2, 1]),
    arraySign([1, 5, 0, 2, -3]),
    arraySign([-1, 1, -1, 1, -1]),
  ];
  ```

  Expected: `[1,0,-1]`

- **Alternate test case**

  ```js
  return arraySign([5]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return arraySign([-5]);
  ```

  Expected: `-1`

**Hinglish:** Product calculate karne ki zarurat nahi; negative parity sign decide, zero whole product sign 0.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
