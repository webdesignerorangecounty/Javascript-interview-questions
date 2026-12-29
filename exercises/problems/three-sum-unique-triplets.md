# Three Sum Unique Triplets

**Level:** Intermediate · **Topics:** Two Pointers, Sorting

## Task

Find all unique `[a,b,c]` triplets summing to 0. Implement `threeSum(nums)` and export `{ threeSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
threeSum([-1,0,1,2,-1,-4]);
```
Expected output:

```text
[[-1,-1,2],[-1,0,1]]
```

## Start

1. Open [starter code](../starter/three-sum-unique-triplets.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs three-sum-unique-triplets starter` from the repository root.
4. Review the [sample solution](../solution/three-sum-unique-triplets.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return threeSum([-1,0,1,2,-1,-4]);
  ```

  Expected: `[[-1,-1,2],[-1,0,1]]`

- **Alternate test case**

  ```js
  return threeSum([0,1,1]);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return threeSum([0,0,0]);
  ```

  Expected: `[[0,0,0]]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
