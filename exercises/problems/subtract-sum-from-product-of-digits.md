# Subtract Sum From Product of Digits

**Level:** Beginner · **Topics:** Math

## Task

Compute `(product of digits) - (sum of digits)` for integer `n`. Implement `subtractProductAndSum(n)` and export `{ subtractProductAndSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/subtract-sum-from-product-of-digits.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs subtract-sum-from-product-of-digits starter` from the repository root.
4. Review the [sample solution](../solution/subtract-sum-from-product-of-digits.cjs) and compare approaches.

## Solution explained

**English:** Extract digits and calculate their product minus sum.

## Example

```js
[subtractProductAndSum(234), subtractProductAndSum(4421)];
```

Expected output:

```text
[15,21]
```

## Full sample solution

```js
function subtractProductAndSum(n) {
  let p = 1,
    s = 0;
  while (n > 0) {
    const d = n % 10;
    p *= d;
    s += d;
    n = Math.floor(n / 10);
  }
  return p - s;
}

module.exports = { subtractProductAndSum };
```

## Fixture contract

- **Standard example case**

  ```js
  return [subtractProductAndSum(234), subtractProductAndSum(4421)];
  ```

  Expected: `[15,21]`

- **Alternate test case**

  ```js
  return subtractProductAndSum(1);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return subtractProductAndSum(10);
  ```

  Expected: `-1`

**Hinglish:** Number decimal digits loop, product multiply each digit aur sum add. Output product-sum.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
