# Edit Distance (Levenshtein)

**Level:** Advanced · **Topics:** Dynamic Programming, Strings

## Task

Compute minimum insert/delete/replace operations to convert `a` into `b`. Implement `minDistance(a, b)` and export `{ minDistance }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/edit-distance-levenshtein.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs edit-distance-levenshtein starter` from the repository root.
4. Review the [sample solution](../solution/edit-distance-levenshtein.cjs) and compare approaches.

## Solution explained

**English:** Compute insertion, deletion, and replacement choices with rolling rows of edit-distance DP.

## Example

```js
minDistance('horse', 'ros');
```

Expected output:

```text
3
```

## Full sample solution

```js
function minDistance(a, b) {
  const m = a.length,
    n = b.length;
  let dp = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const ndp = [i];
    for (let j = 1; j <= n; j++)
      ndp[j] =
        a[i - 1] === b[j - 1]
          ? dp[j - 1]
          : 1 + Math.min(dp[j], ndp[j - 1], dp[j - 1]);
    dp = ndp;
  }
  return dp[n];
}

module.exports = { minDistance };
```

## Fixture contract

- **Standard example case**

  ```js
  return minDistance('horse', 'ros');
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return minDistance('intention', 'execution');
  ```

  Expected: `5`

- **Edge/boundary case**

  ```js
  return minDistance('', 'abc');
  ```

  Expected: `3`

**Hinglish:** Matching char par diagonal value unchanged; mismatch par 1+min(delete,insert,replace). Last cell minimum edits.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
