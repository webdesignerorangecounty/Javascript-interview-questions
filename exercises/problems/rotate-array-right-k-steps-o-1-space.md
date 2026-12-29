# Rotate Array Right K Steps O(1) Space

**Level:** Intermediate · **Topics:** Arrays, Two Pointers

## Task

Rotate array right by `k` steps using reversal trick. Implement `rotateArr(nums, k)` and export `{ rotateArr }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/rotate-array-right-k-steps-o-1-space.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs rotate-array-right-k-steps-o-1-space starter` from the repository root.
4. Review the [sample solution](../solution/rotate-array-right-k-steps-o-1-space.cjs) and compare approaches.

## Solution explained

**English:** Normalize rotation count and reverse entire array and the two segments to rotate right.

## Example

```js
rotateArr([1, 2, 3, 4, 5, 6, 7], 3);
```

Expected output:

```text
[5,6,7,1,2,3,4]
```

## Full sample solution

```js
function rotateArr(nums, k) {
  if (!nums.length) return nums;
  k %= nums.length;
  const rev = (l, r) => {
    while (l < r) {
      [nums[l], nums[r]] = [nums[r], nums[l]];
      l++;
      r--;
    }
  };
  rev(0, nums.length - 1);
  rev(0, k - 1);
  rev(k, nums.length - 1);
  return nums;
}

module.exports = { rotateArr };
```

## Fixture contract

- **Standard example case**

  ```js
  return rotateArr([1, 2, 3, 4, 5, 6, 7], 3);
  ```

  Expected: `[5,6,7,1,2,3,4]`

- **Alternate test case**

  ```js
  return rotateArr([-1, -100, 3, 99], 2);
  ```

  Expected: `[3,99,-1,-100]`

- **Edge/boundary case**

  ```js
  return rotateArr([], 2);
  ```

  Expected: `[]`

**Hinglish:** k ko length modulo lo; poori array reverse, phir first k aur baaki elements reverse karo. Right rotation bina extra array ke ho jayegi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
