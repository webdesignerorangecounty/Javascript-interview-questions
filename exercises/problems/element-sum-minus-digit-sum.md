# Element Sum Minus Digit Sum

**Level:** Beginner · **Topics:** Math, Arrays

## Task

Return `|sum(elements) - sum(all digits)|`. Implement `differenceOfSum(nums)` and export `{ differenceOfSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
differenceOfSum([1,15,6,3]);
```
Expected output:

```text
9
```

## Start

1. Open [starter code](../starter/element-sum-minus-digit-sum.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs element-sum-minus-digit-sum starter` from the repository root.
4. Review the [sample solution](../solution/element-sum-minus-digit-sum.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return differenceOfSum([1,15,6,3]);
  ```

  Expected: `9`

- **Alternate test case**

  ```js
  return differenceOfSum([1,2,3,4]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return differenceOfSum([10]);
  ```

  Expected: `9`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
