# Maximum Product of Two Elements

**Level:** Beginner · **Topics:** Arrays, Sorting

## Task

Choose `i != j` maximizing `(nums[i]-1) * (nums[j]-1)`. Implement `maxProductTwo(nums)` and export `{ maxProductTwo }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
maxProductTwo([3,4,5,2]);
```
Expected output:

```text
12
```

## Start

1. Open [starter code](../starter/maximum-product-of-two-elements.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-product-of-two-elements starter` from the repository root.
4. Review the [sample solution](../solution/maximum-product-of-two-elements.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return maxProductTwo([3,4,5,2]);
  ```

  Expected: `12`

- **Alternate test case**

  ```js
  return maxProductTwo([1,5,4,5]);
  ```

  Expected: `16`

- **Edge/boundary case**

  ```js
  return maxProductTwo([3,7]);
  ```

  Expected: `12`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
