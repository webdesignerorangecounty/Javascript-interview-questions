# Search in Rotated Sorted Array

**Level:** Intermediate · **Topics:** Binary Search

## Task

Find index of `target` in rotated sorted array in O(log n), else `-1`. Implement `searchRotated(nums, target)` and export `{ searchRotated }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
searchRotated([4,5,6,7,0,1,2], 0);
```
Expected output:

```text
4
```

## Start

1. Open [starter code](../starter/search-in-rotated-sorted-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs search-in-rotated-sorted-array starter` from the repository root.
4. Review the [sample solution](../solution/search-in-rotated-sorted-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return searchRotated([4,5,6,7,0,1,2], 0);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return searchRotated([4,5,6,7,0,1,2], 3);
  ```

  Expected: `-1`

- **Edge/boundary case**

  ```js
  return searchRotated([1], 1);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
