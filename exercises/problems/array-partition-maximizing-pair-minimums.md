# Array Partition Maximizing Pair Minimums

**Level:** Beginner · **Topics:** Sorting, Greedy

## Task

Group `2n` numbers into pairs maximizing sum of pair minimums. Implement `arrayPairSum(nums)` and export `{ arrayPairSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
arrayPairSum([1,4,3,2]);
```
Expected output:

```text
4
```

## Start

1. Open [starter code](../starter/array-partition-maximizing-pair-minimums.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs array-partition-maximizing-pair-minimums starter` from the repository root.
4. Review the [sample solution](../solution/array-partition-maximizing-pair-minimums.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return arrayPairSum([1,4,3,2]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return arrayPairSum([6,2,6,5,1,2]);
  ```

  Expected: `9`

- **Edge/boundary case**

  ```js
  return arrayPairSum([1,2]);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
