# Unique Paths in M×N Grid

**Level:** Intermediate · **Topics:** Dynamic Programming, Matrix

## Task

Count unique right/down paths from top-left to bottom-right of m×n grid. Implement `uniquePaths(m, n)` and export `{ uniquePaths }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
uniquePaths(3, 7);
```
Expected output:

```text
28
```

## Start

1. Open [starter code](../starter/unique-paths-in-m-n-grid.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs unique-paths-in-m-n-grid starter` from the repository root.
4. Review the [sample solution](../solution/unique-paths-in-m-n-grid.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return uniquePaths(3, 7);
  ```

  Expected: `28`

- **Alternate test case**

  ```js
  return uniquePaths(3, 2);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return uniquePaths(1, 1);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
