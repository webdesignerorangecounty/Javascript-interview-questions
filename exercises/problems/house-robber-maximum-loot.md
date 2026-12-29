# House Robber Maximum Loot

**Level:** Intermediate · **Topics:** Dynamic Programming

## Task

Maximize sum of non-adjacent elements in array. Implement `rob(nums)` and export `{ rob }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/house-robber-maximum-loot.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs house-robber-maximum-loot starter` from the repository root.
4. Review the [sample solution](../solution/house-robber-maximum-loot.cjs) and compare approaches.

## Solution explained

**English:** Maintain maximum loot with and without the previous house; never pick adjacent houses.

## Example

```js
rob([1, 2, 3, 1]);
```

Expected output:

```text
4
```

## Full sample solution

```js
function rob(nums) {
  let prev2 = 0,
    prev1 = 0;
  for (const n of nums) {
    const cur = Math.max(prev1, prev2 + n);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}

module.exports = { rob };
```

## Fixture contract

- **Standard example case**

  ```js
  return rob([1, 2, 3, 1]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return rob([2, 7, 9, 3, 1]);
  ```

  Expected: `12`

- **Edge/boundary case**

  ```js
  return rob([5]);
  ```

  Expected: `5`

**Hinglish:** Har house par skip ka total vs current+two-back ka total maximum lo. Adjacent house select nahi hoga.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
