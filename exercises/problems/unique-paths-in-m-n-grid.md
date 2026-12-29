# Unique Paths in M×N Grid

**Level:** Intermediate · **Topics:** Dynamic Programming, Matrix

## Task

Count unique right/down paths from top-left to bottom-right of m×n grid. Implement `uniquePaths(m, n)` and export `{ uniquePaths }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/unique-paths-in-m-n-grid.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs unique-paths-in-m-n-grid starter` from the repository root.
4. Review the [sample solution](../solution/unique-paths-in-m-n-grid.cjs) and compare approaches.

## Solution explained

**English:** Use one row of DP initialized to one; each cell adds paths from above and left.

## Example

```js
uniquePaths(3, 7);
```

Expected output:

```text
28
```

## Full sample solution

```js
function uniquePaths(m, n) {
  const dp = new Array(n).fill(1);
  for (let r = 1; r < m; r++) for (let c = 1; c < n; c++) dp[c] += dp[c - 1];
  return dp[n - 1];
}

module.exports = { uniquePaths };
```

## Fixture contract

- **Standard example case**

  ```js
  return uniquePaths(3, 7);
  ```

  Expected: `28`

- **Alternate test case**

  ```js
  return uniquePaths(3, 2);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return uniquePaths(1, 1);
  ```

  Expected: `1`

**Hinglish:** Top/left boundaries one path. dp[c] purana upper count aur dp[c-1] current left count add karke total.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
