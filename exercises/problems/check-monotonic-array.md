# Check Monotonic Array

**Level:** Beginner · **Topics:** Arrays

## Task

Return true if array is entirely non-decreasing or non-increasing. Implement `isMonotonic(nums)` and export `{ isMonotonic }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-monotonic-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-monotonic-array starter` from the repository root.
4. Review the [sample solution](../solution/check-monotonic-array.cjs) and compare approaches.

## Solution explained

**English:** Track whether adjacent elements remain nondecreasing or nonincreasing; accept either.

## Example

```js
[isMonotonic([1, 2, 2, 3]), isMonotonic([1, 3, 2])];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isMonotonic(nums) {
  let inc = true,
    dec = true;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) dec = false;
    if (nums[i] < nums[i - 1]) inc = false;
  }
  return inc || dec;
}

module.exports = { isMonotonic };
```

## Fixture contract

- **Standard example case**

  ```js
  return [isMonotonic([1, 2, 2, 3]), isMonotonic([1, 3, 2])];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isMonotonic([6, 5, 4, 4]);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isMonotonic([1]);
  ```

  Expected: `true`

**Hinglish:** Increasing aur decreasing flags rakho; adjacent relation opposite ho toh flag false. Equal values dono directions allow.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
