# Maximum Nesting Number Grid Row Max

**Level:** Beginner · **Topics:** Matrix, Sorting

## Task

Repeatedly delete largest element from each row and add maximum deleted per round. Implement `deleteGreatestValue(grid)` and export `{ deleteGreatestValue }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
deleteGreatestValue([[1,2,4],[3,3,1]]);
```
Expected output:

```text
8
```

## Start

1. Open [starter code](../starter/maximum-nesting-number-grid-row-max.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-nesting-number-grid-row-max starter` from the repository root.
4. Review the [sample solution](../solution/maximum-nesting-number-grid-row-max.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return deleteGreatestValue([[1,2,4],[3,3,1]]);
  ```

  Expected: `8`

- **Alternate test case**

  ```js
  return deleteGreatestValue([[10]]);
  ```

  Expected: `10`

- **Edge/boundary case**

  ```js
  return deleteGreatestValue([[1,2],[2,1]]);
  ```

  Expected: `3`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
