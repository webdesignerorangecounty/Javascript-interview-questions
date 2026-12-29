# Find Peak Element Index

**Level:** Intermediate · **Topics:** Binary Search

## Task

Return index of any peak element strictly greater than neighbors. Implement `findPeakElement(nums)` and export `{ findPeakElement }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-peak-element-index.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-peak-element-index starter` from the repository root.
4. Review the [sample solution](../solution/find-peak-element-index.cjs) and compare approaches.

## Solution explained

**English:** Compare midpoint to next element and move toward the uphill side until pointers meet.

## Example

```js
[findPeakElement([1, 2, 3, 1]), findPeakElement([5])];
```

Expected output:

```text
[2,0]
```

## Full sample solution

```js
function findPeakElement(nums) {
  let l = 0,
    r = nums.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] < nums[m + 1]) l = m + 1;
    else r = m;
  }
  return l;
}

module.exports = { findPeakElement };
```

## Fixture contract

- **Standard example case**

  ```js
  return [findPeakElement([1, 2, 3, 1]), findPeakElement([5])];
  ```

  Expected: `[2,0]`

- **Alternate test case**

  ```js
  return findPeakElement([1, 2, 3, 4]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return findPeakElement([9, 5, 1]);
  ```

  Expected: `0`

**Hinglish:** m aur m+1 compare, upward slope toh right, downward toh left include mid. Final peak index milta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
