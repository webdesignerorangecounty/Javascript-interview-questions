# Richest Customer Wealth in 2D Matrix

**Level:** Beginner · **Topics:** Matrix, Arrays

## Task

Return largest row sum across all customer bank accounts. Implement `maximumWealth(accounts)` and export `{ maximumWealth }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/richest-customer-wealth-in-2d-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs richest-customer-wealth-in-2d-matrix starter` from the repository root.
4. Review the [sample solution](../solution/richest-customer-wealth-in-2d-matrix.cjs) and compare approaches.

## Solution explained

**English:** Sum each customer's account row and keep highest row total.

## Example

```js
maximumWealth([
  [1, 2, 3],
  [3, 2, 1],
]);
```

Expected output:

```text
6
```

## Full sample solution

```js
function maximumWealth(accounts) {
  return Math.max(0, ...accounts.map((r) => r.reduce((a, b) => a + b, 0)));
}

module.exports = { maximumWealth };
```

## Fixture contract

- **Standard example case**

  ```js
  return maximumWealth([
    [1, 2, 3],
    [3, 2, 1],
  ]);
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return maximumWealth([
    [1, 5],
    [7, 3],
    [3, 5],
  ]);
  ```

  Expected: `10`

- **Edge/boundary case**

  ```js
  return maximumWealth([]);
  ```

  Expected: `0`

**Hinglish:** 2D accounts mein each row wealth sum, maximum compare. Input row components total one customer.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
