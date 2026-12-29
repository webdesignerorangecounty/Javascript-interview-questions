# Count Number of Islands (Grid DFS)

**Level:** Intermediate · **Topics:** Graphs, Matrix

## Task

Count islands of `'1'` connected horizontally/vertically in 2D grid. Implement `numIslands(grid)` and export `{ numIslands }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-number-of-islands-grid-dfs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-number-of-islands-grid-dfs starter` from the repository root.
4. Review the [sample solution](../solution/count-number-of-islands-grid-dfs.cjs) and compare approaches.

## Solution explained

**English:** Scan the grid; each unseen land cell starts DFS that marks its connected four-neighbor island.

## Example

```js
numIslands([
  ['1', '1', '0', '0'],
  ['1', '1', '0', '0'],
  ['0', '0', '1', '0'],
  ['0', '0', '0', '1'],
]);
```

Expected output:

```text
3
```

## Full sample solution

```js
function numIslands(grid) {
  const g = grid.map((r) => [...r]);
  let cnt = 0;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] !== '1')
      return;
    g[r][c] = '0';
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++)
      if (g[r][c] === '1') {
        cnt++;
        dfs(r, c);
      }
  return cnt;
}

module.exports = { numIslands };
```

## Fixture contract

- **Standard example case**

  ```js
  return numIslands([
    ['1', '1', '0', '0'],
    ['1', '1', '0', '0'],
    ['0', '0', '1', '0'],
    ['0', '0', '0', '1'],
  ]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return numIslands([['0', '0']]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return numIslands([['1']]);
  ```

  Expected: `1`

**Hinglish:** Grid copy par '1' mile toh count++, DFS four directions se connected land '0' mark. Ek island ek count.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
