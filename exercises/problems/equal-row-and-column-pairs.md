# Equal Row and Column Pairs

**Level:** Intermediate · **Topics:** Matrix, Hashing

## Task

Count `(r, c)` pairs where row `r` equals column `c` identically. Implement `equalPairs(g)` and export `{ equalPairs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
equalPairs([[3,2,1],[1,7,6],[2,7,7]]);
```
Expected output:

```text
1
```

## Start

1. Open [starter code](../starter/equal-row-and-column-pairs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs equal-row-and-column-pairs starter` from the repository root.
4. Review the [sample solution](../solution/equal-row-and-column-pairs.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return equalPairs([[3,2,1],[1,7,6],[2,7,7]]);
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return equalPairs([[3,1,2,2],[1,4,4,5],[2,4,2,2],[2,4,2,2]]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return equalPairs([[5]]);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
