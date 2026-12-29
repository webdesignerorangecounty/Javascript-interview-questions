# House Robber II (Circular Street)

**Level:** Intermediate · **Topics:** Dynamic Programming

## Task

Maximize loot when first and last houses are adjacent. Implement `robCircle(nums)` and export `{ robCircle }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/house-robber-ii-circular-street.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs house-robber-ii-circular-street starter` from the repository root.
4. Review the [sample solution](../solution/house-robber-ii-circular-street.cjs) and compare approaches.

## Solution explained

**English:** Solve two linear robber ranges, excluding the first or last house, then take maximum.

## Example

```js
robCircle([2, 3, 2]);
```

Expected output:

```text
3
```

## Full sample solution

```js
function robCircle(nums) {
  if (nums.length === 1) return nums[0];
  const line = (a) => {
    let p2 = 0,
      p1 = 0;
    for (const n of a) {
      const c = Math.max(p1, p2 + n);
      p2 = p1;
      p1 = c;
    }
    return p1;
  };
  return Math.max(line(nums.slice(0, -1)), line(nums.slice(1)));
}

module.exports = { robCircle };
```

## Fixture contract

- **Standard example case**

  ```js
  return robCircle([2, 3, 2]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return robCircle([1, 2, 3, 1]);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return robCircle([5]);
  ```

  Expected: `5`

**Hinglish:** Circular first aur last adjacent hain, dono together nahi. Two DP passes first exclude aur last exclude.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
