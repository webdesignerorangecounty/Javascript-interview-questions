# Remove Specified Values From Array

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `without(arr, ...drop)` and export `{ without }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/remove-specified-values-from-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs remove-specified-values-from-array starter` from the repository root.
4. Review the [sample solution](../solution/remove-specified-values-from-array.cjs) and compare approaches.

## Solution explained

**English:** Build a Set of values to remove and filter all matching occurrences.

## Example

```js
without([1, 2, 3, 2, 4], 2, 4);
```

Expected output:

```text
[1,3]
```

## Full sample solution

```js
function without(arr, ...drop) {
  const s = new Set(drop);
  return arr.filter((x) => !s.has(x));
}

module.exports = { without };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return without([1, 2, 3, 2, 4], 2, 4);
  ```

  Expected: `[1,3]`

- **Handles alternate/edge case**

  ```js
  return without([1, 1], 1);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return without([1, 2]);
  ```

  Expected: `[1,2]`

**Hinglish:** Drop values Set mein, arr filter se matching values ke saare occurrences hatao, baaki order preserve.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
