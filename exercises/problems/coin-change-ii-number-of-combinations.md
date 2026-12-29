# Coin Change II (Number of Combinations)

**Level:** Intermediate · **Topics:** Dynamic Programming

## Task

Count number of combinations making up `amount` using infinite coins. Implement `coinWays(amount, coins)` and export `{ coinWays }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty and boundary inputs cleanly

## Example

```js
[coinWays(5,[1,2,5]), coinWays(3,[2])];
```
Expected output:

```text
[4,0]
```

## Start

1. Open [starter code](../starter/coin-change-ii-number-of-combinations.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs coin-change-ii-number-of-combinations starter` from the repository root.
4. Review the [sample solution](../solution/coin-change-ii-number-of-combinations.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [coinWays(5,[1,2,5]), coinWays(3,[2])];
  ```

  Expected: `[4,0]`

- **Alternate test case**

  ```js
  return coinWays(0,[1]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return coinWays(10,[10]);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
