# Max Consecutive Ones III (Flip K Zeros)

**Level:** Intermediate · **Topics:** Sliding Window, Two Pointers

## Task

Return longest subarray of 1s possible by flipping at most `k` zeros. Implement `longestOnes(nums, k)` and export `{ longestOnes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/max-consecutive-ones-iii-flip-k-zeros.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-consecutive-ones-iii-flip-k-zeros starter` from the repository root.
4. Review the [sample solution](../solution/max-consecutive-ones-iii-flip-k-zeros.cjs) and compare approaches.

## Solution explained

**English:** Count zeroes in a moving window, shrink whenever more than k zeroes require flipping.

## Example

```js
longestOnes([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2);
```

Expected output:

```text
6
```

## Full sample solution

```js
function longestOnes(nums, k) {
  let l = 0,
    zeros = 0,
    best = 0;
  for (let r = 0; r < nums.length; r++) {
    if (nums[r] === 0) zeros++;
    while (zeros > k) if (nums[l++] === 0) zeros--;
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { longestOnes };
```

## Fixture contract

- **Standard example case**

  ```js
  return longestOnes([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2);
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return longestOnes([0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], 3);
  ```

  Expected: `10`

- **Edge/boundary case**

  ```js
  return longestOnes([0], 0);
  ```

  Expected: `0`

**Hinglish:** Ones streak with up to k zero flips: right expand, zeros>k par left remove, max valid window.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
