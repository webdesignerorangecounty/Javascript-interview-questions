# Single Element in a Sorted Array

**Level:** Intermediate · **Topics:** Binary Search

## Task

Every element appears twice except one in sorted array. Find it in O(log n). Implement `singleNonDuplicate(nums)` and export `{ singleNonDuplicate }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/single-element-in-a-sorted-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs single-element-in-a-sorted-array starter` from the repository root.
4. Review the [sample solution](../solution/single-element-in-a-sorted-array.cjs) and compare approaches.

## Solution explained

**English:** Binary-search sorted paired values where pairs shift after singleton.

## Example

```js
singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function singleNonDuplicate(nums) {
  let l = 0,
    r = nums.length - 1;
  while (l < r) {
    let m = (l + r) >> 1;
    if (m % 2) m--;
    if (nums[m] === nums[m + 1]) l = m + 2;
    else r = m;
  }
  return nums[l];
}

module.exports = { singleNonDuplicate };
```

## Fixture contract

- **Standard example case**

  ```js
  return singleNonDuplicate([1, 1, 2, 3, 3, 4, 4, 8, 8]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return singleNonDuplicate([3, 3, 7, 7, 10, 11, 11]);
  ```

  Expected: `10`

- **Edge/boundary case**

  ```js
  return singleNonDuplicate([9]);
  ```

  Expected: `9`

**Hinglish:** Mid even index ko pair boundary banao; matching pair toh singleton right, nahi toh left incl mid.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
