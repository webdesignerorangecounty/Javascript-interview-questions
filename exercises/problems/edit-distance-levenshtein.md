# Edit Distance (Levenshtein)

**Level:** Advanced · **Topics:** Dynamic Programming, Strings

## Task

Compute minimum insert/delete/replace operations to convert `a` into `b`. Implement `minDistance(a, b)` and export `{ minDistance }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
minDistance('horse', 'ros');
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/edit-distance-levenshtein.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs edit-distance-levenshtein starter` from the repository root.
4. Review the [sample solution](../solution/edit-distance-levenshtein.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return minDistance('horse', 'ros');
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return minDistance('intention', 'execution');
  ```

  Expected: `5`

- **Edge/boundary case**

  ```js
  return minDistance('', 'abc');
  ```

  Expected: `3`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
