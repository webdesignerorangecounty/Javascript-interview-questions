# All Subsets (Power Set)

**Level:** Intermediate · **Topics:** Backtracking, Recursion

## Task

Return all subsets of a distinct integer array. Implement `subsets(nums)` and export `{ subsets }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
subsets([1,2]);
```
Expected output:

```text
[[],[1],[2],[1,2]]
```

## Start

1. Open [starter code](../starter/all-subsets-power-set.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs all-subsets-power-set starter` from the repository root.
4. Review the [sample solution](../solution/all-subsets-power-set.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return subsets([1,2]);
  ```

  Expected: `[[],[1],[2],[1,2]]`

- **Alternate test case**

  ```js
  return subsets([]);
  ```

  Expected: `[[]]`

- **Edge/boundary case**

  ```js
  return subsets([1,2,3]).length;
  ```

  Expected: `8`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
