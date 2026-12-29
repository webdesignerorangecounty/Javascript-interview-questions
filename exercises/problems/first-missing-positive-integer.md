# First Missing Positive Integer

**Level:** Advanced · **Topics:** Arrays, Hashing

## Task

Find smallest missing positive integer in O(n) time & O(1) space. Implement `firstMissingPositive(nums)` and export `{ firstMissingPositive }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/first-missing-positive-integer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs first-missing-positive-integer starter` from the repository root.
4. Review the [sample solution](../solution/first-missing-positive-integer.cjs) and compare approaches.

## Solution explained

**English:** Place each positive n-range value at index value-1, then scan for the first mismatched position.

## Example

```js
firstMissingPositive([3, 4, -1, 1]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function firstMissingPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++)
    while (nums[i] > 0 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const j = nums[i] - 1;
      [nums[i], nums[j]] = [nums[j], nums[i]];
    }
  for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;
  return n + 1;
}

module.exports = { firstMissingPositive };
```

## Fixture contract

- **Standard example case**

  ```js
  return firstMissingPositive([3, 4, -1, 1]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return firstMissingPositive([1, 2, 0]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return firstMissingPositive([7, 8, 9]);
  ```

  Expected: `1`

**Hinglish:** In-place swaps se number i+1 ko position i par. First incorrect index+1 missing, all present toh n+1.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
