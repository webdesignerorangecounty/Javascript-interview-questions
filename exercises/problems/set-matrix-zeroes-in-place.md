# Set Matrix Zeroes In-Place

**Level:** Intermediate · **Topics:** Matrix

## Task

If an element is 0, set its entire row and column to 0. Implement `setZeroes(m)` and export `{ setZeroes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/set-matrix-zeroes-in-place.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs set-matrix-zeroes-in-place starter` from the repository root.
4. Review the [sample solution](../solution/set-matrix-zeroes-in-place.cjs) and compare approaches.

## Solution explained

**English:** Collect zero rows/columns before editing; then zero cells whose row or column is marked.

## Example

```js
setZeroes([
  [1, 1, 1],
  [1, 0, 1],
  [1, 1, 1],
]);
```

Expected output:

```text
[[1,0,1],[0,0,0],[1,0,1]]
```

## Full sample solution

```js
function setZeroes(m) {
  const rows = new Set(),
    cols = new Set();
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m[0].length; c++)
      if (m[r][c] === 0) {
        rows.add(r);
        cols.add(c);
      }
  for (let r = 0; r < m.length; r++)
    for (let c = 0; c < m[0].length; c++)
      if (rows.has(r) || cols.has(c)) m[r][c] = 0;
  return m;
}

module.exports = { setZeroes };
```

## Fixture contract

- **Standard example case**

  ```js
  return setZeroes([
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ]);
  ```

  Expected: `[[1,0,1],[0,0,0],[1,0,1]]`

- **Alternate test case**

  ```js
  return setZeroes([[0, 1]]);
  ```

  Expected: `[[0,0]]`

- **Edge/boundary case**

  ```js
  return setZeroes([[1]]);
  ```

  Expected: `[[1]]`

**Hinglish:** Pehle original zeros ki rows/cols Set mein store. Second pass marked row/col zero karo; new zeros propagation issue avoid.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
