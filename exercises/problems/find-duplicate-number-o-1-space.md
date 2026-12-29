# Find Duplicate Number (O(1) Space)

**Level:** Intermediate · **Topics:** Two Pointers, Arrays

## Task

Find repeated number in `n+1` integers in `[1..n]` without extra space. Implement `findDuplicate(nums)` and export `{ findDuplicate }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-duplicate-number-o-1-space.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-duplicate-number-o-1-space starter` from the repository root.
4. Review the [sample solution](../solution/find-duplicate-number-o-1-space.cjs) and compare approaches.

## Solution explained

**English:** Treat array values as next pointers and use Floyd cycle detection to find the duplicate entry.

## Example

```js
findDuplicate([1, 3, 4, 2, 2]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function findDuplicate(nums) {
  let s = nums[0],
    f = nums[0];
  do {
    s = nums[s];
    f = nums[nums[f]];
  } while (s !== f);
  s = nums[0];
  while (s !== f) {
    s = nums[s];
    f = nums[f];
  }
  return s;
}

module.exports = { findDuplicate };
```

## Fixture contract

- **Standard example case**

  ```js
  return findDuplicate([1, 3, 4, 2, 2]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findDuplicate([3, 1, 3, 4, 2]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return findDuplicate([1, 1]);
  ```

  Expected: `1`

**Hinglish:** Slow/fast indexes cycle meet, slow start se reset. Equal speed next meet duplicate value identify.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
