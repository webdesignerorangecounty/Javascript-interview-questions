# Running Prefix Sum of 1D Array

**Level:** Beginner · **Topics:** Prefix Sum, Arrays

## Task

Return cumulative running sum array. Implement `runningSum(nums)` and export `{ runningSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
runningSum([1,2,3,4]);
```
Expected output:

```text
[1,3,6,10]
```

## Start

1. Open [starter code](../starter/running-prefix-sum-of-1d-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs running-prefix-sum-of-1d-array starter` from the repository root.
4. Review the [sample solution](../solution/running-prefix-sum-of-1d-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return runningSum([1,2,3,4]);
  ```

  Expected: `[1,3,6,10]`

- **Alternate test case**

  ```js
  return runningSum([1,1,1,1]);
  ```

  Expected: `[1,2,3,4]`

- **Edge/boundary case**

  ```js
  return runningSum([]);
  ```

  Expected: `[]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
