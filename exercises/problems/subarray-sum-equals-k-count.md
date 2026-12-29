# Subarray Sum Equals K Count

**Level:** Intermediate · **Topics:** Prefix Sum, Hashing

## Task

Count total continuous subarrays whose sum equals `k`. Implement `subarraySum(nums, k)` and export `{ subarraySum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/subarray-sum-equals-k-count.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs subarray-sum-equals-k-count starter` from the repository root.
4. Review the [sample solution](../solution/subarray-sum-equals-k-count.cjs) and compare approaches.

## Solution explained

**English:** Accumulate prefix sums; each previously seen sum-k contributes a target-sum subarray.

## Example

```js
subarraySum([1, 1, 1], 2);
```

Expected output:

```text
2
```

## Full sample solution

```js
function subarraySum(nums, k) {
  const map = new Map([[0, 1]]);
  let sum = 0,
    count = 0;
  for (const n of nums) {
    sum += n;
    count += map.get(sum - k) || 0;
    map.set(sum, (map.get(sum) || 0) + 1);
  }
  return count;
}

module.exports = { subarraySum };
```

## Fixture contract

- **Standard example case**

  ```js
  return subarraySum([1, 1, 1], 2);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return subarraySum([1, 2, 3], 3);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return subarraySum([1], 0);
  ```

  Expected: `0`

**Hinglish:** Current prefix minus k agar pehle mila tha toh uske baad ka subarray sum k hai. Map count se sab matches add.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
