# Set Matrix Zeroes In-Place

**Level:** Intermediate · **Topics:** Matrix

## Task

If an element is 0, set its entire row and column to 0. Implement `setZeroes(m)` and export `{ setZeroes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
setZeroes([[1,1,1],[1,0,1],[1,1,1]]);
```
Expected output:

```text
[[1,0,1],[0,0,0],[1,0,1]]
```

## Start

1. Open [starter code](../starter/set-matrix-zeroes-in-place.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs set-matrix-zeroes-in-place starter` from the repository root.
4. Review the [sample solution](../solution/set-matrix-zeroes-in-place.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return setZeroes([[1,1,1],[1,0,1],[1,1,1]]);
  ```

  Expected: `[[1,0,1],[0,0,0],[1,0,1]]`

- **Alternate test case**

  ```js
  return setZeroes([[0,1]]);
  ```

  Expected: `[[0,0]]`

- **Edge/boundary case**

  ```js
  return setZeroes([[1]]);
  ```

  Expected: `[[1]]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
