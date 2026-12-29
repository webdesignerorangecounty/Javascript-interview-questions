# Sliding Window Maximum

**Level:** Advanced · **Topics:** Sliding Window, Queues

## Task

Return maximum value in every contiguous window of size `k` in O(n). Implement `maxSlidingWindow(nums, k)` and export `{ maxSlidingWindow }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3);
```
Expected output:

```text
[3,3,5,5,6,7]
```

## Start

1. Open [starter code](../starter/sliding-window-maximum.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sliding-window-maximum starter` from the repository root.
4. Review the [sample solution](../solution/sliding-window-maximum.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3);
  ```

  Expected: `[3,3,5,5,6,7]`

- **Alternate test case**

  ```js
  return maxSlidingWindow([1], 1);
  ```

  Expected: `[1]`

- **Edge/boundary case**

  ```js
  return maxSlidingWindow([9,11], 2);
  ```

  Expected: `[11]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
