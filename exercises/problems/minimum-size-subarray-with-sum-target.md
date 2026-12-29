# Minimum Size Subarray With Sum ≥ Target

**Level:** Intermediate · **Topics:** Sliding Window, Two Pointers

## Task

Return minimal length of contiguous subarray summing to `>= target`, else `0`. Implement `minSubArrayLen(target, nums)` and export `{ minSubArrayLen }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/minimum-size-subarray-with-sum-target.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-size-subarray-with-sum-target starter` from the repository root.
4. Review the [sample solution](../solution/minimum-size-subarray-with-sum-target.cjs) and compare approaches.

## Solution explained

**English:** Expand positive-number window until sum reaches target, then shrink to minimize length.

## Example

```js
minSubArrayLen(7, [2, 3, 1, 2, 4, 3]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function minSubArrayLen(target, nums) {
  let l = 0,
    sum = 0,
    best = Infinity;
  for (let r = 0; r < nums.length; r++) {
    sum += nums[r];
    while (sum >= target) {
      best = Math.min(best, r - l + 1);
      sum -= nums[l++];
    }
  }
  return best === Infinity ? 0 : best;
}

module.exports = { minSubArrayLen };
```

## Fixture contract

- **Standard example case**

  ```js
  return minSubArrayLen(7, [2, 3, 1, 2, 4, 3]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return minSubArrayLen(11, [1, 1, 1, 1]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return minSubArrayLen(4, [1, 4, 4]);
  ```

  Expected: `1`

**Hinglish:** Right add; sum >=target par left remove karte hue shortest length save. No valid window contract 0.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
