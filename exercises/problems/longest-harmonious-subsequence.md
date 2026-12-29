# Longest Harmonious Subsequence

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Find longest subsequence where `max - min === 1`. Implement `findLHS(nums)` and export `{ findLHS }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findLHS([1,3,2,2,5,2,3,7]);
```
Expected output:

```text
5
```

## Start

1. Open [starter code](../starter/longest-harmonious-subsequence.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-harmonious-subsequence starter` from the repository root.
4. Review the [sample solution](../solution/longest-harmonious-subsequence.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findLHS([1,3,2,2,5,2,3,7]);
  ```

  Expected: `5`

- **Alternate test case**

  ```js
  return findLHS([1,2,3,4]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return findLHS([1,1,1,1]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
