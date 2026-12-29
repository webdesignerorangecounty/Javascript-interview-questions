# Triangle Minimum Path Sum

**Level:** Intermediate · **Topics:** Dynamic Programming, Matrix

## Task

Find minimum top-to-bottom path sum on triangular array where step moves to `i` or `i+1`. Implement `minimumTotalTriangle(tri)` and export `{ minimumTotalTriangle }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/triangle-minimum-path-sum.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs triangle-minimum-path-sum starter` from the repository root.
4. Review the [sample solution](../solution/triangle-minimum-path-sum.cjs) and compare approaches.

## Solution explained

**English:** Run DP from bottom row upward, adding each cell to smaller of its two child path totals.

## Example

```js
minimumTotalTriangle([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]);
```

Expected output:

```text
11
```

## Full sample solution

```js
function minimumTotalTriangle(tri) {
  const dp = [...tri[tri.length - 1]];
  for (let r = tri.length - 2; r >= 0; r--)
    for (let c = 0; c <= r; c++) dp[c] = tri[r][c] + Math.min(dp[c], dp[c + 1]);
  return dp[0];
}

module.exports = { minimumTotalTriangle };
```

## Fixture contract

- **Standard example case**

  ```js
  return minimumTotalTriangle([[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]);
  ```

  Expected: `11`

- **Alternate test case**

  ```js
  return minimumTotalTriangle([[-10]]);
  ```

  Expected: `-10`

- **Edge/boundary case**

  ```js
  return minimumTotalTriangle([[1], [2, 3]]);
  ```

  Expected: `3`

**Hinglish:** Triangle bottom row base lo, upper parent value + min(child1,child2) se update karo. Top cell lowest path sum hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
