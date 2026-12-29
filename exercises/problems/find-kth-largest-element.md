# Find Kth Largest Element

**Level:** Intermediate · **Topics:** Arrays, Sorting

## Task

Return the `k`th largest element (not distinct) in unsorted array. Implement `findKthLargest(nums, k)` and export `{ findKthLargest }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findKthLargest([3,2,1,5,6,4], 2);
```
Expected output:

```text
5
```

## Start

1. Open [starter code](../starter/find-kth-largest-element.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-kth-largest-element starter` from the repository root.
4. Review the [sample solution](../solution/find-kth-largest-element.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findKthLargest([3,2,1,5,6,4], 2);
  ```

  Expected: `5`

- **Alternate test case**

  ```js
  return findKthLargest([3,2,3,1,2,4,5,5,6], 4);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return findKthLargest([1], 1);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
