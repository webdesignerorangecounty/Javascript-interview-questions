# Maximal Square of 1s Area in Binary Matrix

**Level:** Intermediate · **Topics:** Dynamic Programming, Matrix

## Task

Find area of largest square containing only `1`s in 2D binary matrix. Implement `maximalSquare(m)` and export `{ maximalSquare }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
maximalSquare([['1','0','1','0','0'],['1','0','1','1','1'],['1','1','1','1','1'],['1','0','0','1','0']]);
```
Expected output:

```text
4
```

## Start

1. Open [starter code](../starter/maximal-square-of-1s-area-in-binary-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximal-square-of-1s-area-in-binary-matrix starter` from the repository root.
4. Review the [sample solution](../solution/maximal-square-of-1s-area-in-binary-matrix.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return maximalSquare([['1','0','1','0','0'],['1','0','1','1','1'],['1','1','1','1','1'],['1','0','0','1','0']]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return maximalSquare([['0']]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maximalSquare([['1','1'],['1','1']]);
  ```

  Expected: `4`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
