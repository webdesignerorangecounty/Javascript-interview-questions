# Maximal Square of 1s Area in Binary Matrix

**Level:** Intermediate · **Topics:** Dynamic Programming, Matrix

## Task

Find area of largest square containing only `1`s in 2D binary matrix. Implement `maximalSquare(m)` and export `{ maximalSquare }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximal-square-of-1s-area-in-binary-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximal-square-of-1s-area-in-binary-matrix starter` from the repository root.
4. Review the [sample solution](../solution/maximal-square-of-1s-area-in-binary-matrix.cjs) and compare approaches.

## Solution explained

**English:** DP tracks largest square ending at each 1 cell using minimum of top, left and diagonal plus one.

## Example

```js
maximalSquare([
  ['1', '0', '1', '0', '0'],
  ['1', '0', '1', '1', '1'],
  ['1', '1', '1', '1', '1'],
  ['1', '0', '0', '1', '0'],
]);
```

Expected output:

```text
4
```

## Full sample solution

```js
function maximalSquare(m) {
  const R = m.length,
    C = m[0].length;
  let dp = new Array(C + 1).fill(0),
    best = 0;
  for (let r = 1; r <= R; r++) {
    const ndp = new Array(C + 1).fill(0);
    for (let c = 1; c <= C; c++)
      if (m[r - 1][c - 1] === '1') {
        ndp[c] = 1 + Math.min(dp[c], ndp[c - 1], dp[c - 1]);
        best = Math.max(best, ndp[c]);
      }
    dp = ndp;
  }
  return best * best;
}

module.exports = { maximalSquare };
```

## Fixture contract

- **Standard example case**

  ```js
  return maximalSquare([
    ['1', '0', '1', '0', '0'],
    ['1', '0', '1', '1', '1'],
    ['1', '1', '1', '1', '1'],
    ['1', '0', '0', '1', '0'],
  ]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return maximalSquare([['0']]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maximalSquare([
    ['1', '1'],
    ['1', '1'],
  ]);
  ```

  Expected: `4`

**Hinglish:** 1 cell par min(upper,left,diagonal)+1 side length, zero resets. Max side squared area.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
