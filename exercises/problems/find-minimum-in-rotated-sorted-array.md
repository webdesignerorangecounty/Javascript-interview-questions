# Find Minimum in Rotated Sorted Array

**Level:** Intermediate · **Topics:** Binary Search

## Task

Find minimum element in a rotated sorted array in O(log n). Implement `findMinRotated(nums)` and export `{ findMinRotated }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findMinRotated([3,4,5,1,2]);
```
Expected output:

```text
1
```

## Start

1. Open [starter code](../starter/find-minimum-in-rotated-sorted-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-minimum-in-rotated-sorted-array starter` from the repository root.
4. Review the [sample solution](../solution/find-minimum-in-rotated-sorted-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findMinRotated([3,4,5,1,2]);
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return findMinRotated([4,5,6,7,0,1,2]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return findMinRotated([11,13,15,17]);
  ```

  Expected: `11`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
