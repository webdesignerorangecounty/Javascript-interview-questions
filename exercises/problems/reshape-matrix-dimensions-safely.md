# Reshape Matrix Dimensions Safely

**Level:** Beginner · **Topics:** Matrix, Arrays

## Task

Reshape `m` into `r × c` matrix in row-major order if element count matches, else return original. Implement `matrixReshape(m, r, c)` and export `{ matrixReshape }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/reshape-matrix-dimensions-safely.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reshape-matrix-dimensions-safely starter` from the repository root.
4. Review the [sample solution](../solution/reshape-matrix-dimensions-safely.cjs) and compare approaches.

## Solution explained

**English:** Check total element counts match, then map flattened elements into target row/column dimensions; otherwise return original.

## Example

```js
matrixReshape(
  [
    [1, 2],
    [3, 4],
  ],
  1,
  4
);
```

Expected output:

```text
[[1,2,3,4]]
```

## Full sample solution

```js
function matrixReshape(m, r, c) {
  const flat = m.flat();
  if (flat.length !== r * c) return m;
  const out = [];
  for (let i = 0; i < flat.length; i += c) out.push(flat.slice(i, i + c));
  return out;
}

module.exports = { matrixReshape };
```

## Fixture contract

- **Standard example case**

  ```js
  return matrixReshape(
    [
      [1, 2],
      [3, 4],
    ],
    1,
    4
  );
  ```

  Expected: `[[1,2,3,4]]`

- **Alternate test case**

  ```js
  return matrixReshape(
    [
      [1, 2],
      [3, 4],
    ],
    2,
    4
  );
  ```

  Expected: `[[1,2],[3,4]]`

- **Edge/boundary case**

  ```js
  return matrixReshape([[1, 2, 3, 4]], 2, 2);
  ```

  Expected: `[[1,2],[3,4]]`

**Hinglish:** Old rows*cols equals required dimensions ho toh flatten and chunk; mismatch original matrix return.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
