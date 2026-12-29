# Count Connected Components (Provinces)

**Level:** Intermediate · **Topics:** Graphs

## Task

Count connected city groups from n×n adjacency matrix `isConnected`. Implement `findProvinces(mat)` and export `{ findProvinces }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-connected-components-provinces.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-connected-components-provinces starter` from the repository root.
4. Review the [sample solution](../solution/count-connected-components-provinces.cjs) and compare approaches.

## Solution explained

**English:** Traverse each unseen node in adjacency matrix; increment component count at each starting point.

## Example

```js
findProvinces([
  [1, 1, 0],
  [1, 1, 0],
  [0, 0, 1],
]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function findProvinces(mat) {
  const n = mat.length,
    seen = new Set();
  let cnt = 0;
  function dfs(i) {
    seen.add(i);
    for (let j = 0; j < n; j++) if (mat[i][j] && !seen.has(j)) dfs(j);
  }
  for (let i = 0; i < n; i++)
    if (!seen.has(i)) {
      cnt++;
      dfs(i);
    }
  return cnt;
}

module.exports = { findProvinces };
```

## Fixture contract

- **Standard example case**

  ```js
  return findProvinces([
    [1, 1, 0],
    [1, 1, 0],
    [0, 0, 1],
  ]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findProvinces([
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
  ]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return findProvinces([[1]]);
  ```

  Expected: `1`

**Hinglish:** Unvisited city par traversal connected cities mark, one new province count. Repeat all nodes until visited.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
