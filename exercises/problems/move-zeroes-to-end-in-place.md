# Move Zeroes to End In-Place

**Level:** Beginner · **Topics:** Arrays, Two Pointers

## Task

Move all 0s to the end while keeping relative order of non-zeros. Implement `moveZeroes(nums)` and export `{ moveZeroes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/move-zeroes-to-end-in-place.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs move-zeroes-to-end-in-place starter` from the repository root.
4. Review the [sample solution](../solution/move-zeroes-to-end-in-place.cjs) and compare approaches.

## Solution explained

**English:** Compact nonzero elements forward in their original order; fill the remaining positions with zero.

## Example

```js
moveZeroes([0, 1, 0, 3, 12]);
```

Expected output:

```text
[1,3,12,0,0]
```

## Full sample solution

```js
function moveZeroes(nums) {
  let w = 0;
  for (let i = 0; i < nums.length; i++) if (nums[i] !== 0) nums[w++] = nums[i];
  while (w < nums.length) nums[w++] = 0;
  return nums;
}

module.exports = { moveZeroes };
```

## Fixture contract

- **Standard example case**

  ```js
  return moveZeroes([0, 1, 0, 3, 12]);
  ```

  Expected: `[1,3,12,0,0]`

- **Alternate test case**

  ```js
  return moveZeroes([0]);
  ```

  Expected: `[0]`

- **Edge/boundary case**

  ```js
  return moveZeroes([1, 2]);
  ```

  Expected: `[1,2]`

**Hinglish:** Write pointer se nonzero values aage copy karo, baaki positions zero. Original array mutate hota hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
