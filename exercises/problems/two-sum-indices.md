# Two Sum (Indices)

**Level:** Beginner · **Topics:** Arrays, Hashing

## Task

Return indices of two numbers adding up to `target`. Implement `twoSum(nums, target)` and export `{ twoSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/two-sum-indices.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs two-sum-indices starter` from the repository root.
4. Review the [sample solution](../solution/two-sum-indices.cjs) and compare approaches.

## Solution explained

**English:** Store previous values and indices in a Map; find target minus current value before inserting it.

## Example

```js
twoSum([2, 7, 11, 15], 9);
```

Expected output:

```text
[0,1]
```

## Full sample solution

```js
function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}

module.exports = { twoSum };
```

## Fixture contract

- **Standard example case**

  ```js
  return twoSum([2, 7, 11, 15], 9);
  ```

  Expected: `[0,1]`

- **Alternate test case**

  ```js
  return twoSum([3, 2, 4], 6);
  ```

  Expected: `[1,2]`

- **Edge/boundary case**

  ```js
  return twoSum([3, 3], 6);
  ```

  Expected: `[0,1]`

**Hinglish:** Har number ke liye target-current Map mein dhoondho. Pehle mila index aur current index answer hain, same element reuse nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
