# Longest Harmonious Subsequence

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Find longest subsequence where `max - min === 1`. Implement `findLHS(nums)` and export `{ findLHS }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/longest-harmonious-subsequence.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-harmonious-subsequence starter` from the repository root.
4. Review the [sample solution](../solution/longest-harmonious-subsequence.cjs) and compare approaches.

## Solution explained

**English:** Count frequencies and maximize combined count for value v and v+1 when both exist.

## Example

```js
findLHS([1, 3, 2, 2, 5, 2, 3, 7]);
```

Expected output:

```text
5
```

## Full sample solution

```js
function findLHS(nums) {
  const m = new Map();
  for (const x of nums) m.set(x, (m.get(x) || 0) + 1);
  let best = 0;
  for (const [k, v] of m) if (m.has(k + 1)) best = Math.max(best, v + m.get(k + 1));
  return best;
}

module.exports = { findLHS };
```

## Fixture contract

- **Standard example case**

  ```js
  return findLHS([1, 3, 2, 2, 5, 2, 3, 7]);
  ```

  Expected: `5`

- **Alternate test case**

  ```js
  return findLHS([1, 2, 3, 4]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return findLHS([1, 1, 1, 1]);
  ```

  Expected: `0`

**Hinglish:** Harmonious subsequence max-min exactly 1. Frequency Map mein adjacent values ke counts sum ka maximum.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
