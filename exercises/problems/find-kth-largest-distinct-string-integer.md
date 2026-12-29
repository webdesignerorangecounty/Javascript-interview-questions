# Find Kth Largest Distinct String Integer

**Level:** Beginner · **Topics:** Arrays, Sorting

## Task

Return element with maximum frequency difference (max freq - min freq) in array. Implement `maxMinFreqDiff(nums)` and export `{ maxMinFreqDiff }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
maxMinFreqDiff([1,1,1,2,2,3]);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/find-kth-largest-distinct-string-integer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-kth-largest-distinct-string-integer starter` from the repository root.
4. Review the [sample solution](../solution/find-kth-largest-distinct-string-integer.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return maxMinFreqDiff([1,1,1,2,2,3]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return maxMinFreqDiff([5,5]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maxMinFreqDiff([]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
