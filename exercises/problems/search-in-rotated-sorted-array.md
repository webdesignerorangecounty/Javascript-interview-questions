# Search in Rotated Sorted Array

**Level:** Intermediate · **Topics:** Binary Search

## Task

Find index of `target` in rotated sorted array in O(log n), else `-1`. Implement `searchRotated(nums, target)` and export `{ searchRotated }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/search-in-rotated-sorted-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs search-in-rotated-sorted-array starter` from the repository root.
4. Review the [sample solution](../solution/search-in-rotated-sorted-array.cjs) and compare approaches.

## Solution explained

**English:** Use modified binary search: one half remains sorted, so decide whether target lies in that half.

## Example

```js
searchRotated([4, 5, 6, 7, 0, 1, 2], 0);
```

Expected output:

```text
4
```

## Full sample solution

```js
function searchRotated(nums, target) {
  let l = 0,
    r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[l] <= nums[m]) {
      if (target >= nums[l] && target < nums[m]) r = m - 1;
      else l = m + 1;
    } else {
      if (target > nums[m] && target <= nums[r]) l = m + 1;
      else r = m - 1;
    }
  }
  return -1;
}

module.exports = { searchRotated };
```

## Fixture contract

- **Standard example case**

  ```js
  return searchRotated([4, 5, 6, 7, 0, 1, 2], 0);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return searchRotated([4, 5, 6, 7, 0, 1, 2], 3);
  ```

  Expected: `-1`

- **Edge/boundary case**

  ```js
  return searchRotated([1], 1);
  ```

  Expected: `0`

**Hinglish:** Rotated array mein at least ek half sorted hai; target range check se wrong half discard, result index ya -1.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
