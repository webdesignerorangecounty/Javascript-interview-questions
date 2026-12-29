# Minimum Perfect Squares Summing to N

**Level:** Intermediate · **Topics:** Dynamic Programming, Math

## Task

Return fewest perfect squares (`1, 4, 9, ...`) that sum to `n`. Implement `numSquares(n)` and export `{ numSquares }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/minimum-perfect-squares-summing-to-n.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-perfect-squares-summing-to-n starter` from the repository root.
4. Review the [sample solution](../solution/minimum-perfect-squares-summing-to-n.cjs) and compare approaches.

## Solution explained

**English:** Use dp[i] as minimum square count and minimize over subtracting each square not exceeding i.

## Example

```js
[numSquares(12), numSquares(13)];
```

Expected output:

```text
[3,2]
```

## Full sample solution

```js
function numSquares(n) {
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= n; i++)
    for (let s = 1; s * s <= i; s++) dp[i] = Math.min(dp[i], dp[i - s * s] + 1);
  return dp[n];
}

module.exports = { numSquares };
```

## Fixture contract

- **Standard example case**

  ```js
  return [numSquares(12), numSquares(13)];
  ```

  Expected: `[3,2]`

- **Alternate test case**

  ```js
  return numSquares(1);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return numSquares(9);
  ```

  Expected: `1`

**Hinglish:** Perfect squares 1,4,9... candidate subtract; dp[i-square]+1 ka minimum. Base dp[0]=0.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
