# Lemonade Change Exact Tender

**Level:** Beginner · **Topics:** Greedy, Arrays

## Task

Determine if exact change can be returned to every $5/$10/$20 customer. Implement `lemonadeChange(bills)` and export `{ lemonadeChange }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/lemonade-change-exact-tender.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs lemonade-change-exact-tender starter` from the repository root.
4. Review the [sample solution](../solution/lemonade-change-exact-tender.cjs) and compare approaches.

## Solution explained

**English:** Track five- and ten-dollar bills; make change for each payment greedily with available denominations.

## Example

```js
[lemonadeChange([5, 5, 5, 10, 20]), lemonadeChange([5, 5, 10, 10, 20])];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function lemonadeChange(bills) {
  let fives = 0,
    tens = 0;
  for (const b of bills) {
    if (b === 5) fives++;
    else if (b === 10) {
      if (!fives--) return false;
      tens++;
    } else {
      if (tens > 0 && fives > 0) {
        tens--;
        fives--;
      } else if (fives >= 3) fives -= 3;
      else return false;
    }
  }
  return true;
}

module.exports = { lemonadeChange };
```

## Fixture contract

- **Standard example case**

  ```js
  return [lemonadeChange([5, 5, 5, 10, 20]), lemonadeChange([5, 5, 10, 10, 20])];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return lemonadeChange([10]);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return lemonadeChange([]);
  ```

  Expected: `true`

**Hinglish:** Queue payment order maintain. 10 ke liye 5 return; 20 par 10+5 prefer else 3 five; unavailable false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
