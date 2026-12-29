# Reshape Matrix Dimensions Safely

**Level:** Beginner · **Topics:** Matrix, Arrays

## Task

Reshape `m` into `r × c` matrix in row-major order if element count matches, else return original. Implement `matrixReshape(m, r, c)` and export `{ matrixReshape }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
matrixReshape([[1,2],[3,4]], 1, 4);
```
Expected output:

```text
[[1,2,3,4]]
```

## Start

1. Open [starter code](../starter/reshape-matrix-dimensions-safely.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reshape-matrix-dimensions-safely starter` from the repository root.
4. Review the [sample solution](../solution/reshape-matrix-dimensions-safely.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return matrixReshape([[1,2],[3,4]], 1, 4);
  ```

  Expected: `[[1,2,3,4]]`

- **Alternate test case**

  ```js
  return matrixReshape([[1,2],[3,4]], 2, 4);
  ```

  Expected: `[[1,2],[3,4]]`

- **Edge/boundary case**

  ```js
  return matrixReshape([[1,2,3,4]], 2, 2);
  ```

  Expected: `[[1,2],[3,4]]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
