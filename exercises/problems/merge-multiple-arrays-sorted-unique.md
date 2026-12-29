# Merge Multiple Arrays Sorted Unique

**Level:** Beginner · **Topics:** Arrays, Set

## Task

Implement `mergeUniqueSorted(...arrays)` and export `{ mergeUniqueSorted }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/merge-multiple-arrays-sorted-unique.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs merge-multiple-arrays-sorted-unique starter` from the repository root.
4. Review the [sample solution](../solution/merge-multiple-arrays-sorted-unique.cjs) and compare approaches.

## Solution explained

**English:** Combine values across arrays, remove duplicates and numeric-sort ascending.

## Example

```js
mergeUniqueSorted([3, 1], [2, 3, 5], [4, 1]);
```

Expected output:

```text
[1,2,3,4,5]
```

## Full sample solution

```js
function mergeUniqueSorted(...arrays) {
  return Array.from(new Set(arrays.flat())).sort((a, b) => a - b);
}

module.exports = { mergeUniqueSorted };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return mergeUniqueSorted([3, 1], [2, 3, 5], [4, 1]);
  ```

  Expected: `[1,2,3,4,5]`

- **Handles alternate/edge case**

  ```js
  return mergeUniqueSorted([], []);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return mergeUniqueSorted([9, 2, 9]);
  ```

  Expected: `[2,9]`

**Hinglish:** Arrays flatten karke Set mein unique values lo aur a-b sort karo. Source arrays unchanged, output sorted hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
