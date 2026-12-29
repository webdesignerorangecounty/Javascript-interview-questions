# Find All Numbers Appearing Twice

**Level:** Intermediate · **Topics:** Arrays, Hashing

## Task

Given values in `[1..n]`, return integers that appear twice. Implement `findDuplicates(nums)` and export `{ findDuplicates }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-all-numbers-appearing-twice.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-all-numbers-appearing-twice starter` from the repository root.
4. Review the [sample solution](../solution/find-all-numbers-appearing-twice.cjs) and compare approaches.

## Solution explained

**English:** Use values in 1..n as indices; negate their indexed markers, reporting a value when its marker is already negative.

## Example

```js
findDuplicates([4, 3, 2, 7, 8, 2, 3, 1]);
```

Expected output:

```text
[2,3]
```

## Full sample solution

```js
function findDuplicates(nums) {
  const res = [];
  for (let i = 0; i < nums.length; i++) {
    const idx = Math.abs(nums[i]) - 1;
    if (nums[idx] < 0) res.push(idx + 1);
    else nums[idx] = -nums[idx];
  }
  return res;
}

module.exports = { findDuplicates };
```

## Fixture contract

- **Standard example case**

  ```js
  return findDuplicates([4, 3, 2, 7, 8, 2, 3, 1]);
  ```

  Expected: `[2,3]`

- **Alternate test case**

  ```js
  return findDuplicates([1, 1, 2]);
  ```

  Expected: `[1]`

- **Edge/boundary case**

  ```js
  return findDuplicates([1]);
  ```

  Expected: `[]`

**Hinglish:** Absolute value se index=value-1 nikalo. Marker pehle negative ho toh repeated value, warna negate karo. Input in-place mutate hota hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
