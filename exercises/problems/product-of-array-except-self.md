# Product of Array Except Self

**Level:** Intermediate · **Topics:** Arrays, Prefix Sum

## Task

Return array where `out[i]` equals product of all other elements without division. Implement `productExceptSelf(nums)` and export `{ productExceptSelf }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
productExceptSelf([1,2,3,4]);
```
Expected output:

```text
[24,12,8,6]
```

## Start

1. Open [starter code](../starter/product-of-array-except-self.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs product-of-array-except-self starter` from the repository root.
4. Review the [sample solution](../solution/product-of-array-except-self.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return productExceptSelf([1,2,3,4]);
  ```

  Expected: `[24,12,8,6]`

- **Alternate test case**

  ```js
  return productExceptSelf([2,3]);
  ```

  Expected: `[3,2]`

- **Edge/boundary case**

  ```js
  return productExceptSelf([1,0,3]);
  ```

  Expected: `[0,3,0]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
