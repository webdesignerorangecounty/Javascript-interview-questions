# Partition Equal Subset Sum

**Level:** Intermediate · **Topics:** Dynamic Programming

## Task

Return true if array can be partitioned into two subsets with equal sum. Implement `canPartition(nums)` and export `{ canPartition }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
canPartition([1,5,11,5]);
```
Expected output:

```text
true
```

## Start

1. Open [starter code](../starter/partition-equal-subset-sum.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs partition-equal-subset-sum starter` from the repository root.
4. Review the [sample solution](../solution/partition-equal-subset-sum.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return canPartition([1,5,11,5]);
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return canPartition([1,2,3,5]);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return canPartition([2,2]);
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
