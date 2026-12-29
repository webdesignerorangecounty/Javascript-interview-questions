# Binary Search Insert Position

**Level:** Beginner · **Topics:** Binary Search

## Task

Return index of `target` in sorted array, or sorted insertion index. Implement `searchInsert(nums, target)` and export `{ searchInsert }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/binary-search-insert-position.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs binary-search-insert-position starter` from the repository root.
4. Review the [sample solution](../solution/binary-search-insert-position.cjs) and compare approaches.

## Solution explained

**English:** Binary-search lower bound and return the first index whose value is at least target.

## Example

```js
[searchInsert([1, 3, 5, 6], 5), searchInsert([1, 3, 5, 6], 2)];
```

Expected output:

```text
[2,1]
```

## Full sample solution

```js
function searchInsert(nums, target) {
  let l = 0,
    r = nums.length;
  while (l < r) {
    const m = (l + r) >> 1;
    if (nums[m] < target) l = m + 1;
    else r = m;
  }
  return l;
}

module.exports = { searchInsert };
```

## Fixture contract

- **Standard example case**

  ```js
  return [searchInsert([1, 3, 5, 6], 5), searchInsert([1, 3, 5, 6], 2)];
  ```

  Expected: `[2,1]`

- **Alternate test case**

  ```js
  return searchInsert([1, 3, 5, 6], 7);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return searchInsert([], 1);
  ```

  Expected: `0`

**Hinglish:** Sorted array mein left/right narrow karke pehla >=target index locate, missing target ka insertion point bhi wahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
