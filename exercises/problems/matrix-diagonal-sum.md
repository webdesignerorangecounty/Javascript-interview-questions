# Matrix Diagonal Sum

**Level:** Beginner · **Topics:** Matrix

## Task

Sum primary and secondary diagonals of square matrix without double counting center. Implement `diagonalSum(m)` and export `{ diagonalSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/matrix-diagonal-sum.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs matrix-diagonal-sum starter` from the repository root.
4. Review the [sample solution](../solution/matrix-diagonal-sum.cjs) and compare approaches.

## Solution explained

**English:** Sum both diagonal index positions while ensuring odd center contributes only once.

## Example

```js
diagonalSum([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]);
```

Expected output:

```text
25
```

## Full sample solution

```js
function diagonalSum(m) {
  let s = 0,
    n = m.length;
  for (let i = 0; i < n; i++) {
    s += m[i][i];
    if (i !== n - 1 - i) s += m[i][n - 1 - i];
  }
  return s;
}

module.exports = { diagonalSum };
```

## Fixture contract

- **Standard example case**

  ```js
  return diagonalSum([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]);
  ```

  Expected: `25`

- **Alternate test case**

  ```js
  return diagonalSum([
    [1, 1, 1, 1],
    [1, 1, 1, 1],
    [1, 1, 1, 1],
    [1, 1, 1, 1],
  ]);
  ```

  Expected: `8`

- **Edge/boundary case**

  ```js
  return diagonalSum([[5]]);
  ```

  Expected: `5`

**Hinglish:** Primary [i][i], secondary [i][n-1-i]. Same center index ho toh once add.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
