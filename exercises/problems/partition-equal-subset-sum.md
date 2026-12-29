# Partition Equal Subset Sum

**Level:** Intermediate · **Topics:** Dynamic Programming

## Task

Return true if array can be partitioned into two subsets with equal sum. Implement `canPartition(nums)` and export `{ canPartition }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/partition-equal-subset-sum.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs partition-equal-subset-sum starter` from the repository root.
4. Review the [sample solution](../solution/partition-equal-subset-sum.cjs) and compare approaches.

## Solution explained

**English:** If total is even, incrementally build reachable subset sums up to half the total.

## Example

```js
canPartition([1, 5, 11, 5]);
```

Expected output:

```text
true
```

## Full sample solution

```js
function canPartition(nums) {
  const sum = nums.reduce((a, b) => a + b, 0);
  if (sum % 2) return false;
  const t = sum / 2,
    dp = new Set([0]);
  for (const n of nums) for (const v of [...dp]) if (v + n <= t) dp.add(v + n);
  return dp.has(t);
}

module.exports = { canPartition };
```

## Fixture contract

- **Standard example case**

  ```js
  return canPartition([1, 5, 11, 5]);
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return canPartition([1, 2, 3, 5]);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return canPartition([2, 2]);
  ```

  Expected: `true`

**Hinglish:** Total odd toh impossible; Set of reachable sums mein current number add karke target half check.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
