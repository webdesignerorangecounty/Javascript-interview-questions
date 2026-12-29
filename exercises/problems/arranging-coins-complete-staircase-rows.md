# Arranging Coins Complete Staircase Rows

**Level:** Beginner · **Topics:** Binary Search, Math

## Task

Count complete rows of `1+2+...+k <= n` coins. Implement `arrangeCoins(n)` and export `{ arrangeCoins }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/arranging-coins-complete-staircase-rows.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs arranging-coins-complete-staircase-rows starter` from the repository root.
4. Review the [sample solution](../solution/arranging-coins-complete-staircase-rows.cjs) and compare approaches.

## Solution explained

**English:** Determine the largest k with triangular coin count k(k+1)/2 not exceeding available coins.

## Example

```js
[arrangeCoins(5), arrangeCoins(8)];
```

Expected output:

```text
[2,3]
```

## Full sample solution

```js
function arrangeCoins(n) {
  let l = 0,
    r = n;
  while (l <= r) {
    const m = Math.floor((l + r) / 2),
      need = (m * (m + 1)) / 2;
    if (need === n) return m;
    if (need < n) l = m + 1;
    else r = m - 1;
  }
  return r;
}

module.exports = { arrangeCoins };
```

## Fixture contract

- **Standard example case**

  ```js
  return [arrangeCoins(5), arrangeCoins(8)];
  ```

  Expected: `[2,3]`

- **Alternate test case**

  ```js
  return arrangeCoins(1);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return arrangeCoins(0);
  ```

  Expected: `0`

**Hinglish:** Row lengths 1..k ka sum triangular number. Coins enough hone wale maximum complete rows calculate.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
