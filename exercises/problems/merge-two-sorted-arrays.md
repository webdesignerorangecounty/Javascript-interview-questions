# Merge Two Sorted Arrays

**Level:** Beginner · **Topics:** Arrays, Two Pointers

## Task

Implement `mergeSorted(a, b)` and export `{ mergeSorted }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
mergeSorted([1,3,5], [2,4,6]);
```
Expected output:

```text
[1,2,3,4,5,6]
```

## Start

1. Open [starter code](../starter/merge-two-sorted-arrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs merge-two-sorted-arrays starter` from the repository root.
4. Review the [sample solution](../solution/merge-two-sorted-arrays.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return mergeSorted([1,3,5], [2,4,6]);
  ```

  Expected: `[1,2,3,4,5,6]`

- **Handles alternate/edge case**

  ```js
  return mergeSorted([], [1,2]);
  ```

  Expected: `[1,2]`

- **Handles minimal/empty case**

  ```js
  return mergeSorted([1], []);
  ```

  Expected: `[1]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
