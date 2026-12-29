# Coin Change (Minimum Coins)

**Level:** Intermediate · **Topics:** Dynamic Programming

## Task

Return fewest coins required to make `amount`, or `-1` if impossible. Implement `coinChange(coins, amount)` and export `{ coinChange }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
coinChange([1,2,5], 11);
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/coin-change-minimum-coins.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs coin-change-minimum-coins starter` from the repository root.
4. Review the [sample solution](../solution/coin-change-minimum-coins.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return coinChange([1,2,5], 11);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return coinChange([2], 3);
  ```

  Expected: `-1`

- **Edge/boundary case**

  ```js
  return coinChange([1], 0);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
