# Sliding Window Average Array

**Level:** Intermediate · **Topics:** Arrays, Sliding Window

## Task

Compute averages of each contiguous `k`-length subarray rounded to 2 decimals. Implement `movingAvg(nums, k)` and export `{ movingAvg }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Example

```js
movingAvg([1,3,2,6,-1], 3);
```
Expected output:

```text
[2,3.67,2.33]
```

## Start

1. Open [starter code](../starter/sliding-window-average-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sliding-window-average-array starter` from the repository root.
4. Review the [sample solution](../solution/sliding-window-average-array.cjs) and compare approaches.

## Fixture contract

- **Handles standard input**

  ```js
  return movingAvg([1,3,2,6,-1], 3);
  ```

  Expected: `[2,3.67,2.33]`

- **Handles alternate/edge case**

  ```js
  return movingAvg([5], 2);
  ```

  Expected: `[]`

- **Handles boundary case**

  ```js
  return movingAvg([4,8], 2);
  ```

  Expected: `[6]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
