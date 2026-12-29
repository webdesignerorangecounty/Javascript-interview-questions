# Sort Matrix Diagonally

**Level:** Intermediate · **Topics:** Matrix, Sorting

## Task

Sort every top-left to bottom-right diagonal ascending. Implement `diagonalSort(mat)` and export `{ diagonalSort }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/sort-matrix-diagonally.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sort-matrix-diagonally starter` from the repository root.
4. Review the [sample solution](../solution/sort-matrix-diagonally.cjs) and compare approaches.

## Solution explained

**English:** Collect values by row-minus-column diagonal, sort and write them back in traversal order.

## Example

```js
diagonalSort([
  [3, 3, 1, 1],
  [2, 2, 1, 2],
  [1, 1, 1, 2],
]);
```

Expected output:

```text
[[1,1,1,1],[1,2,2,2],[1,2,3,3]]
```

## Full sample solution

```js
function diagonalSort(mat) {
  const R = mat.length,
    C = mat[0].length,
    m = new Map();
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) {
      if (!m.has(r - c)) m.set(r - c, []);
      m.get(r - c).push(mat[r][c]);
    }
  for (const arr of m.values()) arr.sort((a, b) => b - a);
  const out = mat.map((r) => [...r]);
  for (let r = 0; r < R; r++)
    for (let c = 0; c < C; c++) out[r][c] = m.get(r - c).pop();
  return out;
}

module.exports = { diagonalSort };
```

## Fixture contract

- **Standard example case**

  ```js
  return diagonalSort([
    [3, 3, 1, 1],
    [2, 2, 1, 2],
    [1, 1, 1, 2],
  ]);
  ```

  Expected: `[[1,1,1,1],[1,2,2,2],[1,2,3,3]]`

- **Alternate test case**

  ```js
  return diagonalSort([[5]]);
  ```

  Expected: `[[5]]`

- **Edge/boundary case**

  ```js
  return diagonalSort([
    [2, 1],
    [3, 1],
  ]);
  ```

  Expected: `[[1,1],[3,2]]`

**Hinglish:** Same diagonal cells r-c key share karte hain. Har group numeric sort karo, phir respective positions mein write.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
