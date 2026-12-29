# Merge Two Sorted Arrays

**Level:** Beginner · **Topics:** Arrays, Two Pointers

## Task

Implement `mergeSorted(a, b)` and export `{ mergeSorted }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/merge-two-sorted-arrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs merge-two-sorted-arrays starter` from the repository root.
4. Review the [sample solution](../solution/merge-two-sorted-arrays.cjs) and compare approaches.

## Solution explained

**English:** Use two indices to choose smaller next element from sorted arrays and append remaining values.

## Example

```js
mergeSorted([1, 3, 5], [2, 4, 6]);
```

Expected output:

```text
[1,2,3,4,5,6]
```

## Full sample solution

```js
function mergeSorted(a, b) {
  const out = [];
  let i = 0,
    j = 0;
  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);
  while (i < a.length) out.push(a[i++]);
  while (j < b.length) out.push(b[j++]);
  return out;
}

module.exports = { mergeSorted };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return mergeSorted([1, 3, 5], [2, 4, 6]);
  ```

  Expected: `[1,2,3,4,5,6]`

- **Handles alternate/edge case**

  ```js
  return mergeSorted([], [1, 2]);
  ```

  Expected: `[1,2]`

- **Handles minimal/empty case**

  ```js
  return mergeSorted([1], []);
  ```

  Expected: `[1]`

**Hinglish:** Dono sorted arrays ke current values compare, smaller push. Ek khatam toh doosri remainder append.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
