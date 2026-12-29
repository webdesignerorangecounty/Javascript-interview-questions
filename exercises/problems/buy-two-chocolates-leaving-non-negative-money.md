# Buy Two Chocolates Leaving Non-Negative Money

**Level:** Beginner · **Topics:** Greedy, Sorting

## Task

If two cheapest chocolates cost `<= money`, return leftover money; else return `money`. Implement `buyChoco(prices, money)` and export `{ buyChoco }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/buy-two-chocolates-leaving-non-negative-money.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs buy-two-chocolates-leaving-non-negative-money starter` from the repository root.
4. Review the [sample solution](../solution/buy-two-chocolates-leaving-non-negative-money.cjs) and compare approaches.

## Solution explained

**English:** Find two smallest prices; buy if their sum fits money, otherwise retain all money.

## Example

```js
[buyChoco([1, 2, 2], 3), buyChoco([3, 2, 3], 3)];
```

Expected output:

```text
[0,3]
```

## Full sample solution

```js
function buyChoco(prices, money) {
  let m1 = Infinity,
    m2 = Infinity;
  for (const p of prices) {
    if (p < m1) {
      m2 = m1;
      m1 = p;
    } else if (p < m2) m2 = p;
  }
  return m1 + m2 <= money ? money - m1 - m2 : money;
}

module.exports = { buyChoco };
```

## Fixture contract

- **Standard example case**

  ```js
  return [buyChoco([1, 2, 2], 3), buyChoco([3, 2, 3], 3)];
  ```

  Expected: `[0,3]`

- **Alternate test case**

  ```js
  return buyChoco([1, 1], 5);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return buyChoco([5, 5], 2);
  ```

  Expected: `2`

**Hinglish:** Cheapest two chocolates choose, total<=money toh remaining money-total; warna full amount return.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
