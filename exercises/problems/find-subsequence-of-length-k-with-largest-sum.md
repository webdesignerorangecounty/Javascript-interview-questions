# Find Subsequence of Length K With Largest Sum

**Level:** Beginner · **Topics:** Sorting, Arrays

## Task

Pick `k` elements preserving original order maximizing total sum. Implement `maxSubsequenceK(nums, k)` and export `{ maxSubsequenceK }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-subsequence-of-length-k-with-largest-sum.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-subsequence-of-length-k-with-largest-sum starter` from the repository root.
4. Review the [sample solution](../solution/find-subsequence-of-length-k-with-largest-sum.cjs) and compare approaches.

## Solution explained

**English:** Select k largest indexed values, then sort selected indices to restore original subsequence order.

## Example

```js
[maxSubsequenceK([2, 1, 3, 3], 2), maxSubsequenceK([-1, -2, 3, 4], 3)];
```

Expected output:

```text
[[3,3],[-1,3,4]]
```

## Full sample solution

```js
function maxSubsequenceK(nums, k) {
  return nums
    .map((v, i) => [v, i])
    .sort((a, b) => b[0] - a[0])
    .slice(0, k)
    .sort((a, b) => a[1] - b[1])
    .map((x) => x[0]);
}

module.exports = { maxSubsequenceK };
```

## Fixture contract

- **Standard example case**

  ```js
  return [maxSubsequenceK([2, 1, 3, 3], 2), maxSubsequenceK([-1, -2, 3, 4], 3)];
  ```

  Expected: `[[3,3],[-1,3,4]]`

- **Alternate test case**

  ```js
  return maxSubsequenceK([3, 4, 3, 3], 2);
  ```

  Expected: `[3,4]`

- **Edge/boundary case**

  ```js
  return maxSubsequenceK([5], 1);
  ```

  Expected: `[5]`

**Hinglish:** Value sort descending se top k choose, indices sort ascending. Subsequence order preserved, sum maximum.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
