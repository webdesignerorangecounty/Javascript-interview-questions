# Count Negative Numbers in Sorted Matrix

**Level:** Beginner · **Topics:** Matrix, Binary Search

## Task

Count negative numbers in row/col descending sorted matrix. Implement `countNegatives(grid)` and export `{ countNegatives }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
countNegatives([[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]);
```
Expected output:

```text
8
```

## Start

1. Open [starter code](../starter/count-negative-numbers-in-sorted-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-negative-numbers-in-sorted-matrix starter` from the repository root.
4. Review the [sample solution](../solution/count-negative-numbers-in-sorted-matrix.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return countNegatives([[4,3,2,-1],[3,2,1,-1],[1,1,-1,-2],[-1,-1,-2,-3]]);
  ```

  Expected: `8`

- **Alternate test case**

  ```js
  return countNegatives([[3,2],[1,0]]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return countNegatives([[-1]]);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
