# Median of Two Sorted Arrays

**Level:** Advanced · **Topics:** Binary Search, Arrays

## Task

Find median of two sorted arrays cleanly. Implement `findMedianSortedArrays(a, b)` and export `{ findMedianSortedArrays }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findMedianSortedArrays([1,3], [2]);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/median-of-two-sorted-arrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs median-of-two-sorted-arrays starter` from the repository root.
4. Review the [sample solution](../solution/median-of-two-sorted-arrays.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findMedianSortedArrays([1,3], [2]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findMedianSortedArrays([1,2], [3,4]);
  ```

  Expected: `2.5`

- **Edge/boundary case**

  ```js
  return findMedianSortedArrays([], [5]);
  ```

  Expected: `5`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
