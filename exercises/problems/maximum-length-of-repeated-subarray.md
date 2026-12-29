# Maximum Length of Repeated Subarray

**Level:** Intermediate · **Topics:** Dynamic Programming, Arrays

## Task

Return max length of subarray appearing identically in both `a` and `b`. Implement `findLengthSubarray(a, b)` and export `{ findLengthSubarray }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-length-of-repeated-subarray.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-length-of-repeated-subarray starter` from the repository root.
4. Review the [sample solution](../solution/maximum-length-of-repeated-subarray.cjs) and compare approaches.

## Solution explained

**English:** Dynamic programming tracks matching suffix lengths for pairs of positions, retaining the maximum contiguous match.

## Example

```js
findLengthSubarray([1, 2, 3, 2, 1], [3, 2, 1, 4, 7]);
```

Expected output:

```text
3
```

## Full sample solution

```js
function findLengthSubarray(a, b) {
  let dp = new Array(b.length + 1).fill(0),
    best = 0;
  for (let i = 1; i <= a.length; i++) {
    const ndp = new Array(b.length + 1).fill(0);
    for (let j = 1; j <= b.length; j++)
      if (a[i - 1] === b[j - 1]) {
        ndp[j] = dp[j - 1] + 1;
        best = Math.max(best, ndp[j]);
      }
    dp = ndp;
  }
  return best;
}

module.exports = { findLengthSubarray };
```

## Fixture contract

- **Standard example case**

  ```js
  return findLengthSubarray([1, 2, 3, 2, 1], [3, 2, 1, 4, 7]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return findLengthSubarray([0, 0, 0], [0, 0, 0]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return findLengthSubarray([1], [2]);
  ```

  Expected: `0`

**Hinglish:** A[i]===B[j] toh diagonal previous length+1, else zero. Maximum contiguous repeated subarray length.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
