# Max Area of Island

**Level:** Intermediate · **Topics:** Matrix, Graphs

## Task

Find area of largest island of 1s in binary grid. Implement `maxAreaOfIsland(grid)` and export `{ maxAreaOfIsland }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/max-area-of-island.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-area-of-island starter` from the repository root.
4. Review the [sample solution](../solution/max-area-of-island.cjs) and compare approaches.

## Solution explained

**English:** Traverse each unseen land component, count its cells and retain maximum area.

## Example

```js
maxAreaOfIsland([
  [0, 0, 1, 0, 0],
  [0, 1, 1, 1, 0],
  [0, 0, 1, 0, 0],
]);
```

Expected output:

```text
5
```

## Full sample solution

```js
function maxAreaOfIsland(grid) {
  const g = grid.map((r) => [...r]);
  let best = 0;
  function dfs(r, c) {
    if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] !== 1)
      return 0;
    g[r][c] = 0;
    return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);
  }
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++)
      if (g[r][c] === 1) best = Math.max(best, dfs(r, c));
  return best;
}

module.exports = { maxAreaOfIsland };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxAreaOfIsland([
    [0, 0, 1, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 1, 0, 0],
  ]);
  ```

  Expected: `5`

- **Alternate test case**

  ```js
  return maxAreaOfIsland([[0, 0]]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maxAreaOfIsland([[1]]);
  ```

  Expected: `1`

**Hinglish:** Four-neighbor connected 1s ko visit mark karo aur size count. Har island ka largest count area answer hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
