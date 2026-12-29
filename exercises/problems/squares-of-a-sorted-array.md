# Squares of a Sorted Array

**Level:** Beginner · **Topics:** Two Pointers, Arrays

## Task

Return squares of sorted numbers (possibly negative) in sorted order in O(n). Implement `sortedSquares(nums)` and export `{ sortedSquares }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/squares-of-a-sorted-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs squares-of-a-sorted-array starter` from the repository root.
4. Review the [sample solution](../solution/squares-of-a-sorted-array.cjs) and compare approaches.

## Solution explained

**English:** Compare absolute values at both ends and fill largest squared values from the end.

## Example

```js
sortedSquares([-4, -1, 0, 3, 10]);
```

Expected output:

```text
[0,1,9,16,100]
```

## Full sample solution

```js
function sortedSquares(nums) {
  const res = new Array(nums.length);
  let l = 0,
    r = nums.length - 1,
    p = r;
  while (l <= r) {
    if (Math.abs(nums[l]) > Math.abs(nums[r])) res[p--] = nums[l] * nums[l++];
    else res[p--] = nums[r] * nums[r--];
  }
  return res;
}

module.exports = { sortedSquares };
```

## Fixture contract

- **Standard example case**

  ```js
  return sortedSquares([-4, -1, 0, 3, 10]);
  ```

  Expected: `[0,1,9,16,100]`

- **Alternate test case**

  ```js
  return sortedSquares([-7, -3, 2, 3, 11]);
  ```

  Expected: `[4,9,9,49,121]`

- **Edge/boundary case**

  ```js
  return sortedSquares([0]);
  ```

  Expected: `[0]`

**Hinglish:** Negative side ka square bada ho sakta hai. Dono absolute compare, bigger square last unused position mein.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
