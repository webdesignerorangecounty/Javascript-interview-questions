# Generate Pascal's Triangle Rows

**Level:** Beginner · **Topics:** Arrays, Dynamic Programming

## Task

Return the first `numRows` of Pascal's triangle. Implement `generatePascal(rows)` and export `{ generatePascal }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
generatePascal(4);
```
Expected output:

```text
[[1],[1,1],[1,2,1],[1,3,3,1]]
```

## Start

1. Open [starter code](../starter/generate-pascal-s-triangle-rows.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs generate-pascal-s-triangle-rows starter` from the repository root.
4. Review the [sample solution](../solution/generate-pascal-s-triangle-rows.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return generatePascal(4);
  ```

  Expected: `[[1],[1,1],[1,2,1],[1,3,3,1]]`

- **Alternate test case**

  ```js
  return generatePascal(1);
  ```

  Expected: `[[1]]`

- **Edge/boundary case**

  ```js
  return generatePascal(0);
  ```

  Expected: `[]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
