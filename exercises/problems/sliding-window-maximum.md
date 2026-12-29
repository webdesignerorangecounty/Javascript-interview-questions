# Sliding Window Maximum

**Level:** Advanced · **Topics:** Sliding Window, Queues

## Task

Return maximum value in every contiguous window of size `k` in O(n). Implement `maxSlidingWindow(nums, k)` and export `{ maxSlidingWindow }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/sliding-window-maximum.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sliding-window-maximum starter` from the repository root.
4. Review the [sample solution](../solution/sliding-window-maximum.cjs) and compare approaches.

## Solution explained

**English:** Maintain a deque of indices with decreasing values; expire old indices and report front maximum.

## Example

```js
maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3);
```

Expected output:

```text
[3,3,5,5,6,7]
```

## Full sample solution

```js
function maxSlidingWindow(nums, k) {
  const dq = [],
    res = [];
  for (let i = 0; i < nums.length; i++) {
    while (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) res.push(nums[dq[0]]);
  }
  return res;
}

module.exports = { maxSlidingWindow };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3);
  ```

  Expected: `[3,3,5,5,6,7]`

- **Alternate test case**

  ```js
  return maxSlidingWindow([1], 1);
  ```

  Expected: `[1]`

- **Edge/boundary case**

  ```js
  return maxSlidingWindow([9, 11], 2);
  ```

  Expected: `[11]`

**Hinglish:** Window ke bahar old indices pop/shift, smaller tail remove. Deque front har complete k window ka largest value.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
