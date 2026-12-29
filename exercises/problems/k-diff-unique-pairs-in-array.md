# K-Diff Unique Pairs in Array

**Level:** Intermediate · **Topics:** Hashing, Arrays

## Task

Count unique `(a, b)` value pairs with `|a - b| === k` (`k >= 0`). Implement `findPairs(nums, k)` and export `{ findPairs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[findPairs([3,1,4,1,5],2), findPairs([1,3,1,5,4],0)];
```
Expected output:

```text
[2,1]
```

## Start

1. Open [starter code](../starter/k-diff-unique-pairs-in-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs k-diff-unique-pairs-in-array starter` from the repository root.
4. Review the [sample solution](../solution/k-diff-unique-pairs-in-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [findPairs([3,1,4,1,5],2), findPairs([1,3,1,5,4],0)];
  ```

  Expected: `[2,1]`

- **Alternate test case**

  ```js
  return findPairs([1,2,3,4,5], 1);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return findPairs([1], 0);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
