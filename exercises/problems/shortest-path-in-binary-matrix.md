# Shortest Path in Binary Matrix

**Level:** Intermediate · **Topics:** Graphs, BFS

## Task

Find shortest 8-directional clear (0) path from `(0,0)` to `(n-1,n-1)` or `-1`. Implement `shortestPathBinaryMatrix(grid)` and export `{ shortestPathBinaryMatrix }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
shortestPathBinaryMatrix([[0,1],[1,0]]);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/shortest-path-in-binary-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs shortest-path-in-binary-matrix starter` from the repository root.
4. Review the [sample solution](../solution/shortest-path-in-binary-matrix.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return shortestPathBinaryMatrix([[0,1],[1,0]]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return shortestPathBinaryMatrix([[0,0,0],[1,1,0],[1,1,0]]);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return shortestPathBinaryMatrix([[1,0],[0,0]]);
  ```

  Expected: `-1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
