# K Weakest Rows in Binary Matrix

**Level:** Intermediate · **Topics:** Matrix, Sorting

## Task

Rank matrix rows by number of 1s ascending, tie-breaking by row index. Implement `kWeakestRows(mat, k)` and export `{ kWeakestRows }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/k-weakest-rows-in-binary-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs k-weakest-rows-in-binary-matrix starter` from the repository root.
4. Review the [sample solution](../solution/k-weakest-rows-in-binary-matrix.cjs) and compare approaches.

## Solution explained

**English:** Count soldiers per row and sort row indices by count then original index.

## Example

```js
kWeakestRows(
  [
    [1, 1, 0, 0, 0],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 1, 0, 0, 0],
    [1, 1, 1, 1, 1],
  ],
  3
);
```

Expected output:

```text
[2,0,3]
```

## Full sample solution

```js
function kWeakestRows(mat, k) {
  return mat
    .map((r, i) => [r.reduce((a, b) => a + b, 0), i])
    .sort((a, b) => a[0] - b[0] || a[1] - b[1])
    .slice(0, k)
    .map((x) => x[1]);
}

module.exports = { kWeakestRows };
```

## Fixture contract

- **Standard example case**

  ```js
  return kWeakestRows(
    [
      [1, 1, 0, 0, 0],
      [1, 1, 1, 1, 0],
      [1, 0, 0, 0, 0],
      [1, 1, 0, 0, 0],
      [1, 1, 1, 1, 1],
    ],
    3
  );
  ```

  Expected: `[2,0,3]`

- **Alternate test case**

  ```js
  return kWeakestRows(
    [
      [1, 0],
      [0, 0],
      [1, 0],
    ],
    2
  );
  ```

  Expected: `[1,0]`

- **Edge/boundary case**

  ```js
  return kWeakestRows([[1]], 1);
  ```

  Expected: `[0]`

**Hinglish:** Rows ki 1s count, weakness ascending and tie smaller row index. First k indices output.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
