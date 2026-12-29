# Minimum Path Sum in Grid

**Level:** Intermediate · **Topics:** Dynamic Programming, Matrix

## Task

Find path from top-left to bottom-right minimizing sum of visited cells. Implement `minPathSum(grid)` and export `{ minPathSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/minimum-path-sum-in-grid.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-path-sum-in-grid starter` from the repository root.
4. Review the [sample solution](../solution/minimum-path-sum-in-grid.cjs) and compare approaches.

## Solution explained

**English:** Accumulate the smallest path total from top or left in a one-dimensional rolling row.

## Example

```js
minPathSum([
  [1, 3, 1],
  [1, 5, 1],
  [4, 2, 1],
]);
```

Expected output:

```text
7
```

## Full sample solution

```js
function minPathSum(grid) {
  const r = grid.length,
    c = grid[0].length,
    dp = [...grid[0]];
  for (let j = 1; j < c; j++) dp[j] += dp[j - 1];
  for (let i = 1; i < r; i++) {
    dp[0] += grid[i][0];
    for (let j = 1; j < c; j++) dp[j] = grid[i][j] + Math.min(dp[j], dp[j - 1]);
  }
  return dp[c - 1];
}

module.exports = { minPathSum };
```

## Fixture contract

- **Standard example case**

  ```js
  return minPathSum([
    [1, 3, 1],
    [1, 5, 1],
    [4, 2, 1],
  ]);
  ```

  Expected: `7`

- **Alternate test case**

  ```js
  return minPathSum([
    [1, 2, 3],
    [4, 5, 6],
  ]);
  ```

  Expected: `12`

- **Edge/boundary case**

  ```js
  return minPathSum([[5]]);
  ```

  Expected: `5`

**Hinglish:** First row aur column ka cumulative sum banao. Har next cell mein weight+min(up,left) store karo; aakhri dp lowest path cost hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
