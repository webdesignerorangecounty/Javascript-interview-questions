# Maximum Product Subarray

**Level:** Intermediate · **Topics:** Dynamic Programming, Arrays

## Task

Find contiguous subarray with largest product. Implement `maxProduct(nums)` and export `{ maxProduct }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
maxProduct([2,3,-2,4]);
```
Expected output:

```text
6
```

## Start

1. Open [starter code](../starter/maximum-product-subarray.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-product-subarray starter` from the repository root.
4. Review the [sample solution](../solution/maximum-product-subarray.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return maxProduct([2,3,-2,4]);
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return maxProduct([-2,0,-1]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maxProduct([-2,3,-4]);
  ```

  Expected: `24`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
