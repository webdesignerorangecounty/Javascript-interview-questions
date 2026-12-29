# Two Sum II (1-Indexed Sorted Array)

**Level:** Intermediate · **Topics:** Two Pointers, Arrays

## Task

Return 1-based indices `[i, j]` adding to `target` in sorted array. Implement `twoSumSorted(nums, target)` and export `{ twoSumSorted }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/two-sum-ii-1-indexed-sorted-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs two-sum-ii-1-indexed-sorted-array starter` from the repository root.
4. Review the [sample solution](../solution/two-sum-ii-1-indexed-sorted-array.cjs) and compare approaches.

## Solution explained

**English:** Use two pointers on sorted input, adjusting based on sum; convert zero-based indices to one-based.

## Example

```js
twoSumSorted([2, 7, 11, 15], 9);
```

Expected output:

```text
[1,2]
```

## Full sample solution

```js
function twoSumSorted(nums, target) {
  let l = 0,
    r = nums.length - 1;
  while (l < r) {
    const s = nums[l] + nums[r];
    if (s === target) return [l + 1, r + 1];
    if (s < target) l++;
    else r--;
  }
  return [];
}

module.exports = { twoSumSorted };
```

## Fixture contract

- **Standard example case**

  ```js
  return twoSumSorted([2, 7, 11, 15], 9);
  ```

  Expected: `[1,2]`

- **Alternate test case**

  ```js
  return twoSumSorted([2, 3, 4], 6);
  ```

  Expected: `[1,3]`

- **Edge/boundary case**

  ```js
  return twoSumSorted([-1, 0], -1);
  ```

  Expected: `[1,2]`

**Hinglish:** Sum chhota toh left badhao, bada toh right ghatao. Match par indices mein 1 add karke return.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
