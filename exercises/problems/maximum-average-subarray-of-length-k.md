# Maximum Average Subarray of Length K

**Level:** Beginner · **Topics:** Sliding Window, Arrays

## Task

Find contiguous subarray of length `k` having maximum average value. Implement `findMaxAverage(nums, k)` and export `{ findMaxAverage }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findMaxAverage([1,12,-5,-6,50,3], 4);
```
Expected output:

```text
12.75
```

## Start

1. Open [starter code](../starter/maximum-average-subarray-of-length-k.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-average-subarray-of-length-k starter` from the repository root.
4. Review the [sample solution](../solution/maximum-average-subarray-of-length-k.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findMaxAverage([1,12,-5,-6,50,3], 4);
  ```

  Expected: `12.75`

- **Alternate test case**

  ```js
  return findMaxAverage([5], 1);
  ```

  Expected: `5`

- **Edge/boundary case**

  ```js
  return findMaxAverage([0,4,0,3,2], 1);
  ```

  Expected: `4`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
