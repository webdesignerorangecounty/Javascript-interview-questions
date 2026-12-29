# Find Pivot Equilibrium Index

**Level:** Beginner · **Topics:** Prefix Sum, Arrays

## Task

Return leftmost index where left sum equals right sum, else `-1`. Implement `pivotIndex(nums)` and export `{ pivotIndex }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
pivotIndex([1,7,3,6,5,6]);
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/find-pivot-equilibrium-index.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-pivot-equilibrium-index starter` from the repository root.
4. Review the [sample solution](../solution/find-pivot-equilibrium-index.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return pivotIndex([1,7,3,6,5,6]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return pivotIndex([1,2,3]);
  ```

  Expected: `-1`

- **Edge/boundary case**

  ```js
  return pivotIndex([2,1,-1]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
