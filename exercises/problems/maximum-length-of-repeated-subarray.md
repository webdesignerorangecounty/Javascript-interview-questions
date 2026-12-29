# Maximum Length of Repeated Subarray

**Level:** Intermediate · **Topics:** Dynamic Programming, Arrays

## Task

Return max length of subarray appearing identically in both `a` and `b`. Implement `findLengthSubarray(a, b)` and export `{ findLengthSubarray }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findLengthSubarray([1,2,3,2,1], [3,2,1,4,7]);
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/maximum-length-of-repeated-subarray.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-length-of-repeated-subarray starter` from the repository root.
4. Review the [sample solution](../solution/maximum-length-of-repeated-subarray.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findLengthSubarray([1,2,3,2,1], [3,2,1,4,7]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return findLengthSubarray([0,0,0], [0,0,0]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return findLengthSubarray([1], [2]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
