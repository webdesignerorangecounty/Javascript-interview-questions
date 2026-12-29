# Count Number of Islands (Grid DFS)

**Level:** Intermediate · **Topics:** Graphs, Matrix

## Task

Count islands of `'1'` connected horizontally/vertically in 2D grid. Implement `numIslands(grid)` and export `{ numIslands }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
numIslands([['1','1','0','0'],['1','1','0','0'],['0','0','1','0'],['0','0','0','1']]);
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/count-number-of-islands-grid-dfs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-number-of-islands-grid-dfs starter` from the repository root.
4. Review the [sample solution](../solution/count-number-of-islands-grid-dfs.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return numIslands([['1','1','0','0'],['1','1','0','0'],['0','0','1','0'],['0','0','0','1']]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return numIslands([['0','0']]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return numIslands([['1']]);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
