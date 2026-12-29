# Remove Duplicates From Sorted Array Length

**Level:** Beginner · **Topics:** Two Pointers, Arrays

## Task

Deduplicate sorted array in-place and return new unique length. Implement `removeDuplicates(nums)` and export `{ removeDuplicates }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/remove-duplicates-from-sorted-array-length.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs remove-duplicates-from-sorted-array-length starter` from the repository root.
4. Review the [sample solution](../solution/remove-duplicates-from-sorted-array-length.cjs) and compare approaches.

## Solution explained

**English:** Keep a write pointer for distinct values in sorted array and return the new logical length.

## Example

```js
removeDuplicates([1, 1, 2]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function removeDuplicates(nums) {
  if (!nums.length) return 0;
  let w = 1;
  for (let i = 1; i < nums.length; i++)
    if (nums[i] !== nums[i - 1]) nums[w++] = nums[i];
  return w;
}

module.exports = { removeDuplicates };
```

## Fixture contract

- **Standard example case**

  ```js
  return removeDuplicates([1, 1, 2]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]);
  ```

  Expected: `5`

- **Edge/boundary case**

  ```js
  return removeDuplicates([]);
  ```

  Expected: `0`

**Hinglish:** Sorted adjacent duplicates skip karo; unique value write index par overwrite aur final write count return.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
