# Check Toeplitz Diagonal Matrix

**Level:** Beginner · **Topics:** Matrix

## Task

Return true if every top-left to bottom-right diagonal holds identical values. Implement `isToeplitzMatrix(m)` and export `{ isToeplitzMatrix }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-toeplitz-diagonal-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-toeplitz-diagonal-matrix starter` from the repository root.
4. Review the [sample solution](../solution/check-toeplitz-diagonal-matrix.cjs) and compare approaches.

## Solution explained

**English:** Compare each nonfirst-row/nonfirst-column element to its upper-left diagonal neighbor.

## Example

```js
isToeplitzMatrix([
  [1, 2, 3, 4],
  [5, 1, 2, 3],
  [9, 5, 1, 2],
]);
```

Expected output:

```text
true
```

## Full sample solution

```js
function isToeplitzMatrix(m) {
  for (let r = 1; r < m.length; r++)
    for (let c = 1; c < m[0].length; c++)
      if (m[r][c] !== m[r - 1][c - 1]) return false;
  return true;
}

module.exports = { isToeplitzMatrix };
```

## Fixture contract

- **Standard example case**

  ```js
  return isToeplitzMatrix([
    [1, 2, 3, 4],
    [5, 1, 2, 3],
    [9, 5, 1, 2],
  ]);
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return isToeplitzMatrix([
    [1, 2],
    [2, 2],
  ]);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isToeplitzMatrix([[1]]);
  ```

  Expected: `true`

**Hinglish:** Toeplitz mein down-right diagonals same value hote hain. m[r][c] !== m[r-1][c-1] toh false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
