# Transpose 2D Matrix

**Level:** Beginner · **Topics:** Matrix

## Task

Return transpose of an m×n 2D matrix. Implement `transpose(m)` and export `{ transpose }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/transpose-2d-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs transpose-2d-matrix starter` from the repository root.
4. Review the [sample solution](../solution/transpose-2d-matrix.cjs) and compare approaches.

## Solution explained

**English:** Build columns as rows by reading matrix[row][column] for every coordinate.

## Example

```js
transpose([
  [1, 2, 3],
  [4, 5, 6],
]);
```

Expected output:

```text
[[1,4],[2,5],[3,6]]
```

## Full sample solution

```js
function transpose(m) {
  const R = m.length,
    C = m[0].length,
    out = Array.from({ length: C }, () => new Array(R));
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) out[c][r] = m[r][c];
  return out;
}

module.exports = { transpose };
```

## Fixture contract

- **Standard example case**

  ```js
  return transpose([
    [1, 2, 3],
    [4, 5, 6],
  ]);
  ```

  Expected: `[[1,4],[2,5],[3,6]]`

- **Alternate test case**

  ```js
  return transpose([[1]]);
  ```

  Expected: `[[1]]`

- **Edge/boundary case**

  ```js
  return transpose([
    [1, 2],
    [3, 4],
  ]);
  ```

  Expected: `[[1,3],[2,4]]`

**Hinglish:** Transpose mein positions swap: new row corresponding original column. Rectangular dimension reverse ho jati hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
