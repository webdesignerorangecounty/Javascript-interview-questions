# Apply Operations to Array (Merge & Shift Zeroes)

**Level:** Beginner · **Topics:** Arrays, Two Pointers

## Task

Double adjacent equals (`nums[i]*=2, nums[i+1]=0`) then push zeroes right. Implement `applyArrayOps(nums)` and export `{ applyArrayOps }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
applyArrayOps([1,2,2,1,1,0]);
```
Expected output:

```text
[1,4,2,0,0,0]
```

## Start

1. Open [starter code](../starter/apply-operations-to-array-merge-shift-zeroes.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs apply-operations-to-array-merge-shift-zeroes starter` from the repository root.
4. Review the [sample solution](../solution/apply-operations-to-array-merge-shift-zeroes.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return applyArrayOps([1,2,2,1,1,0]);
  ```

  Expected: `[1,4,2,0,0,0]`

- **Alternate test case**

  ```js
  return applyArrayOps([0,1]);
  ```

  Expected: `[1,0]`

- **Edge/boundary case**

  ```js
  return applyArrayOps([2,2]);
  ```

  Expected: `[4,0]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
