# Max Sum of Subarray Size K

**Level:** Beginner · **Topics:** Sliding Window, Arrays

## Task

Find maximum sum of any contiguous subarray of exact size `k`. Implement `maxSumSubarrayK(nums, k)` and export `{ maxSumSubarrayK }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/max-sum-of-subarray-size-k.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-sum-of-subarray-size-k starter` from the repository root.
4. Review the [sample solution](../solution/max-sum-of-subarray-size-k.cjs) and compare approaches.

## Solution explained

**English:** Use a fixed k-length rolling window to maintain maximum sum.

## Example

```js
maxSumSubarrayK([2, 1, 5, 1, 3, 2], 3);
```

Expected output:

```text
9
```

## Full sample solution

```js
function maxSumSubarrayK(nums, k) {
  if (nums.length < k) return 0;
  let s = 0;
  for (let i = 0; i < k; i++) s += nums[i];
  let best = s;
  for (let i = k; i < nums.length; i++) {
    s += nums[i] - nums[i - k];
    best = Math.max(best, s);
  }
  return best;
}

module.exports = { maxSumSubarrayK };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxSumSubarrayK([2, 1, 5, 1, 3, 2], 3);
  ```

  Expected: `9`

- **Alternate test case**

  ```js
  return maxSumSubarrayK([2, 3, 4, 1, 5], 2);
  ```

  Expected: `7`

- **Edge/boundary case**

  ```js
  return maxSumSubarrayK([1], 2);
  ```

  Expected: `0`

**Hinglish:** First k sum, next value add aur outgoing subtract; har window ka largest sum compare.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
