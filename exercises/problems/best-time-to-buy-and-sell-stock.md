# Best Time to Buy and Sell Stock

**Level:** Beginner · **Topics:** Arrays, Greedy

## Task

Maximize single buy-sell stock profit from daily price array. Implement `maxProfit(prices)` and export `{ maxProfit }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/best-time-to-buy-and-sell-stock.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs best-time-to-buy-and-sell-stock starter` from the repository root.
4. Review the [sample solution](../solution/best-time-to-buy-and-sell-stock.cjs) and compare approaches.

## Solution explained

**English:** Scan prices once, retaining the lowest prior purchase price and best profit so far.

## Example

```js
maxProfit([7, 1, 5, 3, 6, 4]);
```

Expected output:

```text
5
```

## Full sample solution

```js
function maxProfit(prices) {
  let min = Infinity,
    best = 0;
  for (const p of prices) {
    min = Math.min(min, p);
    best = Math.max(best, p - min);
  }
  return best;
}

module.exports = { maxProfit };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxProfit([7, 1, 5, 3, 6, 4]);
  ```

  Expected: `5`

- **Alternate test case**

  ```js
  return maxProfit([7, 6, 4, 3, 1]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maxProfit([2]);
  ```

  Expected: `0`

**Hinglish:** Har din minimum buying price update karo aur current-min ka maximum track karo. Loss hi mile toh profit zero.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
