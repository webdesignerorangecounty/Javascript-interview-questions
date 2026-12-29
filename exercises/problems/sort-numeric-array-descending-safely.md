# Sort Numeric Array Descending Safely

**Level:** Beginner · **Topics:** Arrays, Sorting

## Task

Implement `sortDesc(arr)` and export `{ sortDesc }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/sort-numeric-array-descending-safely.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sort-numeric-array-descending-safely starter` from the repository root.
4. Review the [sample solution](../solution/sort-numeric-array-descending-safely.cjs) and compare approaches.

## Solution explained

**English:** Sort a copied numeric array with descending comparator.

## Example

```js
sortDesc([10, 2, 100, 35]);
```

Expected output:

```text
[100,35,10,2]
```

## Full sample solution

```js
function sortDesc(arr) {
  return [...arr].sort((a, b) => b - a);
}

module.exports = { sortDesc };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return sortDesc([10, 2, 100, 35]);
  ```

  Expected: `[100,35,10,2]`

- **Handles alternate/edge case**

  ```js
  return sortDesc([]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return sortDesc([-5, 0, -1]);
  ```

  Expected: `[0,-1,-5]`

**Hinglish:** b-a comparator se high-to-low numerical order; copy use karke source untouched.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
