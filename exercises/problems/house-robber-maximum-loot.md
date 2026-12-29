# House Robber Maximum Loot

**Level:** Intermediate · **Topics:** Dynamic Programming

## Task

Maximize sum of non-adjacent elements in array. Implement `rob(nums)` and export `{ rob }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
rob([1,2,3,1]);
```
Expected output:

```text
4
```

## Start

1. Open [starter code](../starter/house-robber-maximum-loot.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs house-robber-maximum-loot starter` from the repository root.
4. Review the [sample solution](../solution/house-robber-maximum-loot.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return rob([1,2,3,1]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return rob([2,7,9,3,1]);
  ```

  Expected: `12`

- **Edge/boundary case**

  ```js
  return rob([5]);
  ```

  Expected: `5`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
