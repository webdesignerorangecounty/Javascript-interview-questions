# Find Missing Number in 0..N

**Level:** Beginner · **Topics:** Math, Bit Manipulation

## Task

Return the single missing number from range `[0, n]`. Implement `missingNumber(nums)` and export `{ missingNumber }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
missingNumber([3,0,1]);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/find-missing-number-in-0-n.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-missing-number-in-0-n starter` from the repository root.
4. Review the [sample solution](../solution/find-missing-number-in-0-n.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return missingNumber([3,0,1]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return missingNumber([0,1]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return missingNumber([9,6,4,2,3,5,7,0,1]);
  ```

  Expected: `8`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
