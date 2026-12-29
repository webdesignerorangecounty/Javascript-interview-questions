# K-Diff Unique Pairs in Array

**Level:** Intermediate · **Topics:** Hashing, Arrays

## Task

Count unique `(a, b)` value pairs with `|a - b| === k` (`k >= 0`). Implement `findPairs(nums, k)` and export `{ findPairs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/k-diff-unique-pairs-in-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs k-diff-unique-pairs-in-array starter` from the repository root.
4. Review the [sample solution](../solution/k-diff-unique-pairs-in-array.cjs) and compare approaches.

## Solution explained

**English:** Use frequency or membership counts to count unique pairs with absolute difference k; handle k=0 duplicates separately.

## Example

```js
[findPairs([3, 1, 4, 1, 5], 2), findPairs([1, 3, 1, 5, 4], 0)];
```

Expected output:

```text
[2,1]
```

## Full sample solution

```js
function findPairs(nums, k) {
  if (k < 0) return 0;
  const m = new Map();
  for (const n of nums) m.set(n, (m.get(n) || 0) + 1);
  let cnt = 0;
  for (const [n, v] of m) {
    if (k === 0) {
      if (v > 1) cnt++;
    } else if (m.has(n + k)) cnt++;
  }
  return cnt;
}

module.exports = { findPairs };
```

## Fixture contract

- **Standard example case**

  ```js
  return [findPairs([3, 1, 4, 1, 5], 2), findPairs([1, 3, 1, 5, 4], 0)];
  ```

  Expected: `[2,1]`

- **Alternate test case**

  ```js
  return findPairs([1, 2, 3, 4, 5], 1);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return findPairs([1], 0);
  ```

  Expected: `0`

**Hinglish:** k>0 par x+k exists toh unique pair, k=0 par frequency>=2. Negative k invalid under contract.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
