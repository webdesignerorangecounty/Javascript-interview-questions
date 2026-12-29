# Longest Increasing Subsequence (O(n log n))

**Level:** Intermediate · **Topics:** Binary Search, Dynamic Programming

## Task

Return length of strictly longest increasing subsequence. Implement `lengthOfLIS(nums)` and export `{ lengthOfLIS }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
lengthOfLIS([10,9,2,5,3,7,101,18]);
```
Expected output:

```text
4
```

## Start

1. Open [starter code](../starter/longest-increasing-subsequence-o-n-log-n.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-increasing-subsequence-o-n-log-n starter` from the repository root.
4. Review the [sample solution](../solution/longest-increasing-subsequence-o-n-log-n.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return lengthOfLIS([10,9,2,5,3,7,101,18]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return lengthOfLIS([7,7,7]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return lengthOfLIS([]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
