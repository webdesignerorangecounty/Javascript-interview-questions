# Find Duplicate Number (O(1) Space)

**Level:** Intermediate · **Topics:** Two Pointers, Arrays

## Task

Find repeated number in `n+1` integers in `[1..n]` without extra space. Implement `findDuplicate(nums)` and export `{ findDuplicate }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findDuplicate([1,3,4,2,2]);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/find-duplicate-number-o-1-space.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-duplicate-number-o-1-space starter` from the repository root.
4. Review the [sample solution](../solution/find-duplicate-number-o-1-space.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findDuplicate([1,3,4,2,2]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findDuplicate([3,1,3,4,2]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return findDuplicate([1,1]);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
