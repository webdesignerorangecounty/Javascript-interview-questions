# Contains Duplicate Within Distance K

**Level:** Beginner · **Topics:** Sliding Window, Hashing

## Task

Return true if two equal elements have `|i - j| <= k`. Implement `containsNearbyDuplicate(nums, k)` and export `{ containsNearbyDuplicate }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/contains-duplicate-within-distance-k.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs contains-duplicate-within-distance-k starter` from the repository root.
4. Review the [sample solution](../solution/contains-duplicate-within-distance-k.cjs) and compare approaches.

## Solution explained

**English:** Track previous occurrence indices or maintain recent-window membership, accepting repeats within k positions.

## Example

```js
[
  containsNearbyDuplicate([1, 2, 3, 1], 3),
  containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2),
];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function containsNearbyDuplicate(nums, k) {
  const m = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (m.has(nums[i]) && i - m.get(nums[i]) <= k) return true;
    m.set(nums[i], i);
  }
  return false;
}

module.exports = { containsNearbyDuplicate };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    containsNearbyDuplicate([1, 2, 3, 1], 3),
    containsNearbyDuplicate([1, 2, 3, 1, 2, 3], 2),
  ];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return containsNearbyDuplicate([1, 0, 1, 1], 1);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return containsNearbyDuplicate([], 1);
  ```

  Expected: `false`

**Hinglish:** Same value ki last index se current distance <=k toh true; older repeats enough nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
