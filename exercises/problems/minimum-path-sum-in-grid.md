# Minimum Path Sum in Grid

**Level:** Intermediate · **Topics:** Dynamic Programming, Matrix

## Task

Find path from top-left to bottom-right minimizing sum of visited cells. Implement `minPathSum(grid)` and export `{ minPathSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
minPathSum([[1,3,1],[1,5,1],[4,2,1]]);
```
Expected output:

```text
7
```

## Start

1. Open [starter code](../starter/minimum-path-sum-in-grid.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-path-sum-in-grid starter` from the repository root.
4. Review the [sample solution](../solution/minimum-path-sum-in-grid.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return minPathSum([[1,3,1],[1,5,1],[4,2,1]]);
  ```

  Expected: `7`

- **Alternate test case**

  ```js
  return minPathSum([[1,2,3],[4,5,6]]);
  ```

  Expected: `12`

- **Edge/boundary case**

  ```js
  return minPathSum([[5]]);
  ```

  Expected: `5`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
