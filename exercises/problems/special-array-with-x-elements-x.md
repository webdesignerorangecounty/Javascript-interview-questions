# Special Array With X Elements >= X

**Level:** Beginner · **Topics:** Sorting, Binary Search

## Task

Return `x` if exactly `x` values in `nums` are `>= x`, else `-1`. Implement `specialArray(nums)` and export `{ specialArray }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[specialArray([3,5]), specialArray([0,0]), specialArray([0,4,3,0,4])];
```
Expected output:

```text
[2,-1,3]
```

## Start

1. Open [starter code](../starter/special-array-with-x-elements-x.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs special-array-with-x-elements-x starter` from the repository root.
4. Review the [sample solution](../solution/special-array-with-x-elements-x.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [specialArray([3,5]), specialArray([0,0]), specialArray([0,4,3,0,4])];
  ```

  Expected: `[2,-1,3]`

- **Alternate test case**

  ```js
  return specialArray([1]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return specialArray([]);
  ```

  Expected: `-1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
