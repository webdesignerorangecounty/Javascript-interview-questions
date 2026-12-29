# Find First and Last Position in Sorted Array

**Level:** Intermediate · **Topics:** Binary Search

## Task

Return `[firstIdx, lastIdx]` of `target`, or `[-1,-1]`. Implement `searchRange(nums, target)` and export `{ searchRange }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
searchRange([5,7,7,8,8,10], 8);
```
Expected output:

```text
[3,4]
```

## Start

1. Open [starter code](../starter/find-first-and-last-position-in-sorted-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-first-and-last-position-in-sorted-array starter` from the repository root.
4. Review the [sample solution](../solution/find-first-and-last-position-in-sorted-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return searchRange([5,7,7,8,8,10], 8);
  ```

  Expected: `[3,4]`

- **Alternate test case**

  ```js
  return searchRange([5,7,7,8,8,10], 6);
  ```

  Expected: `[-1,-1]`

- **Edge/boundary case**

  ```js
  return searchRange([], 0);
  ```

  Expected: `[-1,-1]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
