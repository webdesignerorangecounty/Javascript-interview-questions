# Target Sum With +/- Signs

**Level:** Intermediate · **Topics:** Dynamic Programming

## Task

Count ways to assign `+` or `-` before each element to sum to `target`. Implement `findTargetSumWays(nums, target)` and export `{ findTargetSumWays }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/target-sum-with-signs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs target-sum-with-signs starter` from the repository root.
4. Review the [sample solution](../solution/target-sum-with-signs.cjs) and compare approaches.

## Solution explained

**English:** Count reachable signed sums by extending each prior sum with both +n and -n.

## Example

```js
findTargetSumWays([1, 1, 1, 1, 1], 3);
```

Expected output:

```text
5
```

## Full sample solution

```js
function findTargetSumWays(nums, target) {
  let dp = new Map([[0, 1]]);
  for (const n of nums) {
    const next = new Map();
    for (const [s, cnt] of dp) {
      next.set(s + n, (next.get(s + n) || 0) + cnt);
      next.set(s - n, (next.get(s - n) || 0) + cnt);
    }
    dp = next;
  }
  return dp.get(target) || 0;
}

module.exports = { findTargetSumWays };
```

## Fixture contract

- **Standard example case**

  ```js
  return findTargetSumWays([1, 1, 1, 1, 1], 3);
  ```

  Expected: `5`

- **Alternate test case**

  ```js
  return findTargetSumWays([1], 1);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return findTargetSumWays([1], 2);
  ```

  Expected: `0`

**Hinglish:** DP Map sum->ways. Har number se plus aur minus new sums, same sum ke ways accumulate; target count.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
