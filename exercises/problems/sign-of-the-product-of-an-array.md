# Sign of the Product of an Array

**Level:** Beginner · **Topics:** Math, Arrays

## Task

Return `1`, `-1`, or `0` for product sign without overflowing. Implement `arraySign(nums)` and export `{ arraySign }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[arraySign([-1,-2,-3,-4,3,2,1]), arraySign([1,5,0,2,-3]), arraySign([-1,1,-1,1,-1])];
```
Expected output:

```text
[1,0,-1]
```

## Start

1. Open [starter code](../starter/sign-of-the-product-of-an-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sign-of-the-product-of-an-array starter` from the repository root.
4. Review the [sample solution](../solution/sign-of-the-product-of-an-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [arraySign([-1,-2,-3,-4,3,2,1]), arraySign([1,5,0,2,-3]), arraySign([-1,1,-1,1,-1])];
  ```

  Expected: `[1,0,-1]`

- **Alternate test case**

  ```js
  return arraySign([5]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return arraySign([-5]);
  ```

  Expected: `-1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
