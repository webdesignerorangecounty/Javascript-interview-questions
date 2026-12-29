# Maximum Ice Cream Bars With Coins

**Level:** Intermediate · **Topics:** Greedy, Sorting

## Task

Buy max number of items from `costs` array within `coins` budget. Implement `maxIceCream(costs, coins)` and export `{ maxIceCream }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-ice-cream-bars-with-coins.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-ice-cream-bars-with-coins starter` from the repository root.
4. Review the [sample solution](../solution/maximum-ice-cream-bars-with-coins.cjs) and compare approaches.

## Solution explained

**English:** Sort ice-cream costs ascending and buy greedily until next exceeds remaining coins.

## Example

```js
maxIceCream([1, 3, 2, 4, 1], 7);
```

Expected output:

```text
4
```

## Full sample solution

```js
function maxIceCream(costs, coins) {
  const s = [...costs].sort((a, b) => a - b);
  let c = 0;
  for (const p of s) {
    if (coins < p) break;
    coins -= p;
    c++;
  }
  return c;
}

module.exports = { maxIceCream };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxIceCream([1, 3, 2, 4, 1], 7);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return maxIceCream([10, 6, 8, 7, 7, 8], 5);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maxIceCream([1, 6, 3, 1, 2, 5], 20);
  ```

  Expected: `6`

**Hinglish:** Cheapest first purchase maximum count allow. Coins subtract per item, insufficient par stop.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
