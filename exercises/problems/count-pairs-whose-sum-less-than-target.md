# Count Pairs Whose Sum Less Than Target

**Level:** Beginner · **Topics:** Two Pointers, Sorting

## Task

Count `i < j` pairs where `nums[i] + nums[j] < target`. Implement `countPairsLess(nums, target)` and export `{ countPairsLess }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
countPairsLess([-1,1,2,3,1], 2);
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/count-pairs-whose-sum-less-than-target.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-pairs-whose-sum-less-than-target starter` from the repository root.
4. Review the [sample solution](../solution/count-pairs-whose-sum-less-than-target.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return countPairsLess([-1,1,2,3,1], 2);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return countPairsLess([-6,2,5,-2,-7,-1,3], -2);
  ```

  Expected: `10`

- **Edge/boundary case**

  ```js
  return countPairsLess([1], 5);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
