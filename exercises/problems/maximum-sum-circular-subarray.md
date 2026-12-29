# Maximum Sum Circular Subarray

**Level:** Intermediate · **Topics:** Dynamic Programming, Arrays

## Task

Find maximum possible sum of a non-empty circular subarray. Implement `maxSubarraySumCircular(nums)` and export `{ maxSubarraySumCircular }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-sum-circular-subarray.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-sum-circular-subarray starter` from the repository root.
4. Review the [sample solution](../solution/maximum-sum-circular-subarray.cjs) and compare approaches.

## Solution explained

**English:** Compute maximum and minimum linear subarray sums; wrapping candidate is total minus minimum, handling all-negative input.

## Example

```js
maxSubarraySumCircular([5, -3, 5]);
```

Expected output:

```text
10
```

## Full sample solution

```js
function maxSubarraySumCircular(nums) {
  let tot = 0,
    curMax = 0,
    maxS = -Infinity,
    curMin = 0,
    minS = Infinity;
  for (const n of nums) {
    curMax = Math.max(curMax + n, n);
    maxS = Math.max(maxS, curMax);
    curMin = Math.min(curMin + n, n);
    minS = Math.min(minS, curMin);
    tot += n;
  }
  return maxS > 0 ? Math.max(maxS, tot - minS) : maxS;
}

module.exports = { maxSubarraySumCircular };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxSubarraySumCircular([5, -3, 5]);
  ```

  Expected: `10`

- **Alternate test case**

  ```js
  return maxSubarraySumCircular([1, -2, 3, -2]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return maxSubarraySumCircular([-3, -2, -3]);
  ```

  Expected: `-2`

**Hinglish:** Kadane max/min run karo; circular best total-min contiguous segment, but all negative case normal max choose.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
