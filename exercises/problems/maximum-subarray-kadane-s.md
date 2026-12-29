# Maximum Subarray (Kadane's)

**Level:** Intermediate · **Topics:** Arrays, Dynamic Programming

## Task

Find the contiguous subarray with the largest sum. Implement `maxSubArray(nums)` and export `{ maxSubArray }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
maxSubArray([-2,1,-3,4,-1,2,1,-5,4]);
```
Expected output:

```text
6
```

## Start

1. Open [starter code](../starter/maximum-subarray-kadane-s.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-subarray-kadane-s starter` from the repository root.
4. Review the [sample solution](../solution/maximum-subarray-kadane-s.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return maxSubArray([-2,1,-3,4,-1,2,1,-5,4]);
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return maxSubArray([1]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return maxSubArray([-3,-1,-2]);
  ```

  Expected: `-1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
