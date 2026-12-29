# Fast Integer Power (x^n)

**Level:** Intermediate · **Topics:** Math, Recursion

## Task

Implement `fastPow(x, n)` and export `{ fastPow }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/fast-integer-power-x-n.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs fast-integer-power-x-n starter` from the repository root.
4. Review the [sample solution](../solution/fast-integer-power-x-n.cjs) and compare approaches.

## Solution explained

**English:** Exponentiation by squaring halves exponent and multiplies selected powers; invert for negative exponent.

## Example

```js
[fastPow(2, 10), fastPow(2, -2), fastPow(5, 0)];
```

Expected output:

```text
[1024,0.25,1]
```

## Full sample solution

```js
function fastPow(x, n) {
  if (n === 0) return 1;
  if (n < 0) return 1 / fastPow(x, -n);
  let res = 1,
    base = x;
  while (n > 0) {
    if (n % 2 === 1) res *= base;
    base *= base;
    n = Math.floor(n / 2);
  }
  return res;
}

module.exports = { fastPow };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [fastPow(2, 10), fastPow(2, -2), fastPow(5, 0)];
  ```

  Expected: `[1024,0.25,1]`

- **Handles alternate/edge case**

  ```js
  return fastPow(3, 4);
  ```

  Expected: `81`

- **Handles minimal/empty case**

  ```js
  return fastPow(1, 100);
  ```

  Expected: `1`

**Hinglish:** Power binary decomposition se repeatedly square base; odd exponent par product multiply. Negative power reciprocal.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
