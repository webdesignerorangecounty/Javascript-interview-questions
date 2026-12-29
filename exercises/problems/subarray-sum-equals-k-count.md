# Subarray Sum Equals K Count

**Level:** Intermediate · **Topics:** Prefix Sum, Hashing

## Task

Count total continuous subarrays whose sum equals `k`. Implement `subarraySum(nums, k)` and export `{ subarraySum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
subarraySum([1,1,1], 2);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/subarray-sum-equals-k-count.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs subarray-sum-equals-k-count starter` from the repository root.
4. Review the [sample solution](../solution/subarray-sum-equals-k-count.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return subarraySum([1,1,1], 2);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return subarraySum([1,2,3], 3);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return subarraySum([1], 0);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
