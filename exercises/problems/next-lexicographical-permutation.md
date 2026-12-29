# Next Lexicographical Permutation

**Level:** Intermediate · **Topics:** Arrays, Two Pointers

## Task

Rearrange `nums` into the next lexicographically greater permutation in-place. Implement `nextPermutation(nums)` and export `{ nextPermutation }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
nextPermutation([1,2,3]);
```
Expected output:

```text
[1,3,2]
```

## Start

1. Open [starter code](../starter/next-lexicographical-permutation.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs next-lexicographical-permutation starter` from the repository root.
4. Review the [sample solution](../solution/next-lexicographical-permutation.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return nextPermutation([1,2,3]);
  ```

  Expected: `[1,3,2]`

- **Alternate test case**

  ```js
  return nextPermutation([3,2,1]);
  ```

  Expected: `[1,2,3]`

- **Edge/boundary case**

  ```js
  return nextPermutation([1,1,5]);
  ```

  Expected: `[1,5,1]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
