# Find Nth Largest Unique Number

**Level:** Beginner · **Topics:** Arrays, Sorting

## Task

Implement `nthLargest(arr, n)` and export `{ nthLargest }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/find-nth-largest-unique-number.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-nth-largest-unique-number starter` from the repository root.
4. Review the [sample solution](../solution/find-nth-largest-unique-number.cjs) and compare approaches.

## Solution explained

**English:** Deduplicate numbers, sort descending and return the requested distinct rank.

## Example

```js
nthLargest([3, 2, 3, 1, 5], 2);
```

Expected output:

```text
3
```

## Full sample solution

```js
function nthLargest(arr, n) {
  const u = Array.from(new Set(arr)).sort((a, b) => b - a);
  return u[n - 1] ?? null;
}

module.exports = { nthLargest };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return nthLargest([3, 2, 3, 1, 5], 2);
  ```

  Expected: `3`

- **Handles alternate/edge case**

  ```js
  return nthLargest([1, 1], 2);
  ```

  Expected: `null`

- **Handles minimal/empty case**

  ```js
  return nthLargest([9, 4, 7], 1);
  ```

  Expected: `9`

**Hinglish:** Set se unique numbers banao, descending sort aur n-th distinct index n-1 choose karo. Invalid rank contract alag hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
