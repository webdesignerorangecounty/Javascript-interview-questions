# Maximum Average Subarray of Length K

**Level:** Beginner · **Topics:** Sliding Window, Arrays

## Task

Find contiguous subarray of length `k` having maximum average value. Implement `findMaxAverage(nums, k)` and export `{ findMaxAverage }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-average-subarray-of-length-k.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-average-subarray-of-length-k starter` from the repository root.
4. Review the [sample solution](../solution/maximum-average-subarray-of-length-k.cjs) and compare approaches.

## Solution explained

**English:** Maintain rolling sum of k consecutive elements and maximize sum/k.

## Example

```js
findMaxAverage([1, 12, -5, -6, 50, 3], 4);
```

Expected output:

```text
12.75
```

## Full sample solution

```js
function findMaxAverage(nums, k) {
  let sum = 0;
  for (let i = 0; i < k; i++) sum += nums[i];
  let best = sum;
  for (let i = k; i < nums.length; i++) {
    sum += nums[i] - nums[i - k];
    best = Math.max(best, sum);
  }
  return best / k;
}

module.exports = { findMaxAverage };
```

## Fixture contract

- **Standard example case**

  ```js
  return findMaxAverage([1, 12, -5, -6, 50, 3], 4);
  ```

  Expected: `12.75`

- **Alternate test case**

  ```js
  return findMaxAverage([5], 1);
  ```

  Expected: `5`

- **Edge/boundary case**

  ```js
  return findMaxAverage([0, 4, 0, 3, 2], 1);
  ```

  Expected: `4`

**Hinglish:** First k ka sum; next window mein entering add aur leaving subtract. Maximum sum divided by k answer.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
