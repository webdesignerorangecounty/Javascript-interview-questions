# Integer Break Maximum Product

**Level:** Intermediate · **Topics:** Dynamic Programming, Math

## Task

Split positive integer `n >= 2` into `k >= 2` positive integers maximizing product. Implement `integerBreak(n)` and export `{ integerBreak }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[integerBreak(2), integerBreak(10)];
```
Expected output:

```text
[1,36]
```

## Start

1. Open [starter code](../starter/integer-break-maximum-product.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs integer-break-maximum-product starter` from the repository root.
4. Review the [sample solution](../solution/integer-break-maximum-product.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [integerBreak(2), integerBreak(10)];
  ```

  Expected: `[1,36]`

- **Alternate test case**

  ```js
  return integerBreak(4);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return integerBreak(8);
  ```

  Expected: `18`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
