# Find Pivot Equilibrium Index

**Level:** Beginner · **Topics:** Prefix Sum, Arrays

## Task

Return leftmost index where left sum equals right sum, else `-1`. Implement `pivotIndex(nums)` and export `{ pivotIndex }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-pivot-equilibrium-index.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-pivot-equilibrium-index starter` from the repository root.
4. Review the [sample solution](../solution/find-pivot-equilibrium-index.cjs) and compare approaches.

## Solution explained

**English:** Maintain left sum while deriving right sum from total minus current and left; return matching index.

## Example

```js
pivotIndex([1, 7, 3, 6, 5, 6]);
```

Expected output:

```text
3
```

## Full sample solution

```js
function pivotIndex(nums) {
  const tot = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  for (let i = 0; i < nums.length; i++) {
    if (left === tot - left - nums[i]) return i;
    left += nums[i];
  }
  return -1;
}

module.exports = { pivotIndex };
```

## Fixture contract

- **Standard example case**

  ```js
  return pivotIndex([1, 7, 3, 6, 5, 6]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return pivotIndex([1, 2, 3]);
  ```

  Expected: `-1`

- **Edge/boundary case**

  ```js
  return pivotIndex([2, 1, -1]);
  ```

  Expected: `0`

**Hinglish:** Total sum calculate, har i par right=total-left-current. Equal left/right par pivot return.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
