# Rotting Oranges Minimum Minutes

**Level:** Intermediate · **Topics:** Graphs, BFS

## Task

Find minimum minutes for all fresh oranges (1) to rot (2), or -1. Implement `orangesRotting(grid)` and export `{ orangesRotting }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/rotting-oranges-minimum-minutes.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs rotting-oranges-minimum-minutes starter` from the repository root.
4. Review the [sample solution](../solution/rotting-oranges-minimum-minutes.cjs) and compare approaches.

## Solution explained

**English:** Multi-source BFS from all rotten cells; each layer consumes one minute and infects fresh neighbors.

## Example

```js
orangesRotting([
  [2, 1, 1],
  [1, 1, 0],
  [0, 1, 1],
]);
```

Expected output:

```text
4
```

## Full sample solution

```js
function orangesRotting(grid) {
  const g = grid.map((r) => [...r]),
    q = [];
  let fresh = 0,
    mins = 0;
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++) {
      if (g[r][c] === 2) q.push([r, c]);
      else if (g[r][c] === 1) fresh++;
    }
  while (q.length && fresh > 0) {
    mins++;
    const sz = q.length;
    for (let k = 0; k < sz; k++) {
      const [r, c] = q.shift();
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nr = r + dr,
          nc = c + dc;
        if (
          nr >= 0 &&
          nc >= 0 &&
          nr < g.length &&
          nc < g[0].length &&
          g[nr][nc] === 1
        ) {
          g[nr][nc] = 2;
          fresh--;
          q.push([nr, nc]);
        }
      }
    }
  }
  return fresh === 0 ? mins : -1;
}

module.exports = { orangesRotting };
```

## Fixture contract

- **Standard example case**

  ```js
  return orangesRotting([
    [2, 1, 1],
    [1, 1, 0],
    [0, 1, 1],
  ]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return orangesRotting([
    [2, 1, 1],
    [0, 1, 1],
    [1, 0, 1],
  ]);
  ```

  Expected: `-1`

- **Edge/boundary case**

  ```js
  return orangesRotting([[0, 2]]);
  ```

  Expected: `0`

**Hinglish:** Sab rotten oranges initial queue mein. Har BFS level ek minute, neighbors fresh count reduce. Fresh remain toh -1.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
