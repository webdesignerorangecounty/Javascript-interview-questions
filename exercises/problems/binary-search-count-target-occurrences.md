# Binary Search Count Target Occurrences

**Level:** Beginner · **Topics:** Binary Search

## Task

Count total occurrences of `target` in sorted array in O(log n). Implement `countOccurrencesSorted(nums, target)` and export `{ countOccurrencesSorted }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/binary-search-count-target-occurrences.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs binary-search-count-target-occurrences starter` from the repository root.
4. Review the [sample solution](../solution/binary-search-count-target-occurrences.cjs) and compare approaches.

## Solution explained

**English:** Perform first and last binary searches for equal target, then calculate last-first+1.

## Example

```js
countOccurrencesSorted([1, 2, 2, 2, 3, 4], 2);
```

Expected output:

```text
3
```

## Full sample solution

```js
function countOccurrencesSorted(nums, target) {
  const b = (f) => {
    let l = 0,
      r = nums.length - 1,
      ans = -1;
    while (l <= r) {
      const m = (l + r) >> 1;
      if (nums[m] === target) {
        ans = m;
        if (f) r = m - 1;
        else l = m + 1;
      } else if (nums[m] < target) l = m + 1;
      else r = m - 1;
    }
    return ans;
  };
  const first = b(true);
  return first === -1 ? 0 : b(false) - first + 1;
}

module.exports = { countOccurrencesSorted };
```

## Fixture contract

- **Standard example case**

  ```js
  return countOccurrencesSorted([1, 2, 2, 2, 3, 4], 2);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return countOccurrencesSorted([1, 2, 3], 9);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return countOccurrencesSorted([], 1);
  ```

  Expected: `0`

**Hinglish:** First occurrence left search, last right search; both boundaries se count. Absent target zero.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
