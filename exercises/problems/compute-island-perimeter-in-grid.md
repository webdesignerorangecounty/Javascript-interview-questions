# Compute Island Perimeter in Grid

**Level:** Beginner · **Topics:** Matrix, Graphs

## Task

Compute total perimeter of connected 1 cells in binary matrix. Implement `islandPerimeter(g)` and export `{ islandPerimeter }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/compute-island-perimeter-in-grid.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs compute-island-perimeter-in-grid starter` from the repository root.
4. Review the [sample solution](../solution/compute-island-perimeter-in-grid.cjs) and compare approaches.

## Solution explained

**English:** Count four boundary edges per land cell minus shared interior edges.

## Example

```js
islandPerimeter([
  [0, 1, 0, 0],
  [1, 1, 1, 0],
  [0, 1, 0, 0],
  [1, 1, 0, 0],
]);
```

Expected output:

```text
16
```

## Full sample solution

```js
function islandPerimeter(g) {
  let p = 0;
  for (let r = 0; r < g.length; r++)
    for (let c = 0; c < g[0].length; c++)
      if (g[r][c] === 1) {
        p += 4;
        if (r > 0 && g[r - 1][c]) p -= 2;
        if (c > 0 && g[r][c - 1]) p -= 2;
      }
  return p;
}

module.exports = { islandPerimeter };
```

## Fixture contract

- **Standard example case**

  ```js
  return islandPerimeter([
    [0, 1, 0, 0],
    [1, 1, 1, 0],
    [0, 1, 0, 0],
    [1, 1, 0, 0],
  ]);
  ```

  Expected: `16`

- **Alternate test case**

  ```js
  return islandPerimeter([[1]]);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return islandPerimeter([[1, 0]]);
  ```

  Expected: `4`

**Hinglish:** Har land cell chaar edges deta hai; neighboring land ke shared edges remove karo. Water ya boundary wali sides perimeter mein.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
