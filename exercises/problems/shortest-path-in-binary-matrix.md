# Shortest Path in Binary Matrix

**Level:** Intermediate · **Topics:** Graphs, BFS

## Task

Find shortest 8-directional clear (0) path from `(0,0)` to `(n-1,n-1)` or `-1`. Implement `shortestPathBinaryMatrix(grid)` and export `{ shortestPathBinaryMatrix }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/shortest-path-in-binary-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs shortest-path-in-binary-matrix starter` from the repository root.
4. Review the [sample solution](../solution/shortest-path-in-binary-matrix.cjs) and compare approaches.

## Solution explained

**English:** BFS through open grid cells with permitted eight-direction neighbors to find shortest path length.

## Example

```js
shortestPathBinaryMatrix([
  [0, 1],
  [1, 0],
]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function shortestPathBinaryMatrix(grid) {
  const n = grid.length;
  if (grid[0][0] || grid[n - 1][n - 1]) return -1;
  const g = grid.map((r) => [...r]),
    q = [[0, 0, 1]];
  g[0][0] = 1;
  while (q.length) {
    const [r, c, d] = q.shift();
    if (r === n - 1 && c === n - 1) return d;
    for (let dr = -1; dr <= 1; dr++)
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr,
          nc = c + dc;
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && g[nr][nc] === 0) {
          g[nr][nc] = 1;
          q.push([nr, nc, d + 1]);
        }
      }
  }
  return -1;
}

module.exports = { shortestPathBinaryMatrix };
```

## Fixture contract

- **Standard example case**

  ```js
  return shortestPathBinaryMatrix([
    [0, 1],
    [1, 0],
  ]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return shortestPathBinaryMatrix([
    [0, 0, 0],
    [1, 1, 0],
    [1, 1, 0],
  ]);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return shortestPathBinaryMatrix([
    [1, 0],
    [0, 0],
  ]);
  ```

  Expected: `-1`

**Hinglish:** Open start aur end validate karo, phir BFS level-wise eight neighbors visit. Destination pehli baar mile toh shortest path; impossible par -1.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
