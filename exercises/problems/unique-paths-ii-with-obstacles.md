# Unique Paths II With Obstacles

**Level:** Intermediate · **Topics:** Dynamic Programming, Matrix

## Task

Count paths from `(0,0)` to bottom-right avoiding `1` obstacle cells. Implement `uniquePathsWithObstacles(g)` and export `{ uniquePathsWithObstacles }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/unique-paths-ii-with-obstacles.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs unique-paths-ii-with-obstacles starter` from the repository root.
4. Review the [sample solution](../solution/unique-paths-ii-with-obstacles.cjs) and compare approaches.

## Solution explained

**English:** Compute grid path counts from top/left, resetting blocked cells to zero.

## Example

```js
uniquePathsWithObstacles([
  [0, 0, 0],
  [0, 1, 0],
  [0, 0, 0],
]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function uniquePathsWithObstacles(g) {
  if (g[0][0] === 1) return 0;
  const cols = g[0].length,
    dp = new Array(cols).fill(0);
  dp[0] = 1;
  for (const row of g)
    for (let c = 0; c < cols; c++) {
      if (row[c] === 1) dp[c] = 0;
      else if (c > 0) dp[c] += dp[c - 1];
    }
  return dp[cols - 1];
}

module.exports = { uniquePathsWithObstacles };
```

## Fixture contract

- **Standard example case**

  ```js
  return uniquePathsWithObstacles([
    [0, 0, 0],
    [0, 1, 0],
    [0, 0, 0],
  ]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return uniquePathsWithObstacles([
    [0, 1],
    [0, 0],
  ]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return uniquePathsWithObstacles([[1]]);
  ```

  Expected: `0`

**Hinglish:** Blocked grid cell par dp zero karo. Free cell ke liye above+left counts add, last cell total paths.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
