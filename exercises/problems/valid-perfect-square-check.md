# Valid Perfect Square Check

**Level:** Beginner · **Topics:** Binary Search, Math

## Task

Return true if positive integer `num` is a perfect square without `Math.sqrt`. Implement `isPerfectSquare(n)` and export `{ isPerfectSquare }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/valid-perfect-square-check.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs valid-perfect-square-check starter` from the repository root.
4. Review the [sample solution](../solution/valid-perfect-square-check.cjs) and compare approaches.

## Solution explained

**English:** Binary-search positive integer candidates, comparing their square with n until equal or exhausted.

## Example

```js
[isPerfectSquare(16), isPerfectSquare(14)];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isPerfectSquare(n) {
  let l = 1,
    r = n;
  while (l <= r) {
    const m = Math.floor((l + r) / 2),
      sq = m * m;
    if (sq === n) return true;
    if (sq < n) l = m + 1;
    else r = m - 1;
  }
  return false;
}

module.exports = { isPerfectSquare };
```

## Fixture contract

- **Standard example case**

  ```js
  return [isPerfectSquare(16), isPerfectSquare(14)];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isPerfectSquare(1);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isPerfectSquare(81);
  ```

  Expected: `true`

**Hinglish:** Mid ka square compare karo; chhota toh higher candidate, bada toh lower. Exact match true, otherwise false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
