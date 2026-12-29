# Min Cost Move Chips Same Position

**Level:** Beginner · **Topics:** Greedy, Math

## Task

Moving +/-2 costs 0, +/-1 costs 1. Find minimum cost to stack all chips. Implement `minCostToMoveChips(pos)` and export `{ minCostToMoveChips }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[minCostToMoveChips([1,2,3]), minCostToMoveChips([2,2,2,3,3])];
```
Expected output:

```text
[1,2]
```

## Start

1. Open [starter code](../starter/min-cost-move-chips-same-position.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs min-cost-move-chips-same-position starter` from the repository root.
4. Review the [sample solution](../solution/min-cost-move-chips-same-position.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [minCostToMoveChips([1,2,3]), minCostToMoveChips([2,2,2,3,3])];
  ```

  Expected: `[1,2]`

- **Alternate test case**

  ```js
  return minCostToMoveChips([1,1000000000]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return minCostToMoveChips([2]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
