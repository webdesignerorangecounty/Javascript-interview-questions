# Min Cost Move Chips Same Position

**Level:** Beginner · **Topics:** Greedy, Math

## Task

Moving +/-2 costs 0, +/-1 costs 1. Find minimum cost to stack all chips. Implement `minCostToMoveChips(pos)` and export `{ minCostToMoveChips }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/min-cost-move-chips-same-position.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs min-cost-move-chips-same-position starter` from the repository root.
4. Review the [sample solution](../solution/min-cost-move-chips-same-position.cjs) and compare approaches.

## Solution explained

**English:** Count odd/even positions and choose smaller group to move at unit cost.

## Example

```js
[minCostToMoveChips([1, 2, 3]), minCostToMoveChips([2, 2, 2, 3, 3])];
```

Expected output:

```text
[1,2]
```

## Full sample solution

```js
function minCostToMoveChips(pos) {
  let odd = 0,
    even = 0;
  for (const p of pos)
    if (p % 2) odd++;
    else even++;
  return Math.min(odd, even);
}

module.exports = { minCostToMoveChips };
```

## Fixture contract

- **Standard example case**

  ```js
  return [minCostToMoveChips([1, 2, 3]), minCostToMoveChips([2, 2, 2, 3, 3])];
  ```

  Expected: `[1,2]`

- **Alternate test case**

  ```js
  return minCostToMoveChips([1, 1000000000]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return minCostToMoveChips([2]);
  ```

  Expected: `0`

**Hinglish:** Two-unit moves free, parity change 1 cost. All chips one parity par, min(even,odd) cost.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
