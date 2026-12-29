# Sort Colors (Dutch National Flag)

**Level:** Intermediate · **Topics:** Two Pointers, Sorting

## Task

Sort array containing only `0`, `1`, and `2` in a single O(n) pass. Implement `sortColors(nums)` and export `{ sortColors }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/sort-colors-dutch-national-flag.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sort-colors-dutch-national-flag starter` from the repository root.
4. Review the [sample solution](../solution/sort-colors-dutch-national-flag.cjs) and compare approaches.

## Solution explained

**English:** Use three pointers to partition 0s to front, 2s to back, and scan 1s.

## Example

```js
sortColors([2, 0, 2, 1, 1, 0]);
```

Expected output:

```text
[0,0,1,1,2,2]
```

## Full sample solution

```js
function sortColors(nums) {
  let l = 0,
    m = 0,
    h = nums.length - 1;
  while (m <= h) {
    if (nums[m] === 0) {
      [nums[l], nums[m]] = [nums[m], nums[l]];
      l++;
      m++;
    } else if (nums[m] === 1) m++;
    else {
      [nums[m], nums[h]] = [nums[h], nums[m]];
      h--;
    }
  }
  return nums;
}

module.exports = { sortColors };
```

## Fixture contract

- **Standard example case**

  ```js
  return sortColors([2, 0, 2, 1, 1, 0]);
  ```

  Expected: `[0,0,1,1,2,2]`

- **Alternate test case**

  ```js
  return sortColors([2, 0, 1]);
  ```

  Expected: `[0,1,2]`

- **Edge/boundary case**

  ```js
  return sortColors([1]);
  ```

  Expected: `[1]`

**Hinglish:** Mid 0 ho toh left swap, 2 ho toh right swap (mid recheck), 1 ho toh advance; in-place three regions.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
