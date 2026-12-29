# Max Length Equal 0s and 1s Subarray

**Level:** Intermediate · **Topics:** Prefix Sum, Hashing

## Task

Find maximum length of contiguous subarray with equal number of 0 and 1. Implement `findMaxLengthBinary(nums)` and export `{ findMaxLengthBinary }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[findMaxLengthBinary([0,1]), findMaxLengthBinary([0,1,0])];
```
Expected output:

```text
[2,2]
```

## Start

1. Open [starter code](../starter/max-length-equal-0s-and-1s-subarray.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-length-equal-0s-and-1s-subarray starter` from the repository root.
4. Review the [sample solution](../solution/max-length-equal-0s-and-1s-subarray.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [findMaxLengthBinary([0,1]), findMaxLengthBinary([0,1,0])];
  ```

  Expected: `[2,2]`

- **Alternate test case**

  ```js
  return findMaxLengthBinary([0,0,1,0,0,0,1,1]);
  ```

  Expected: `6`

- **Edge/boundary case**

  ```js
  return findMaxLengthBinary([1]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
