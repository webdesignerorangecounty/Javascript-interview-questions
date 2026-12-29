# Max Product Difference Between Two Pairs

**Level:** Beginner · **Topics:** Sorting, Arrays

## Task

Maximize `(a*b) - (c*d)` selecting 4 distinct indices from `nums`. Implement `maxProductDifference(nums)` and export `{ maxProductDifference }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
maxProductDifference([5,6,2,7,4]);
```
Expected output:

```text
34
```

## Start

1. Open [starter code](../starter/max-product-difference-between-two-pairs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-product-difference-between-two-pairs starter` from the repository root.
4. Review the [sample solution](../solution/max-product-difference-between-two-pairs.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return maxProductDifference([5,6,2,7,4]);
  ```

  Expected: `34`

- **Alternate test case**

  ```js
  return maxProductDifference([4,2,5,9,7,4,8]);
  ```

  Expected: `64`

- **Edge/boundary case**

  ```js
  return maxProductDifference([1,2,3,4]);
  ```

  Expected: `10`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
