# Move Zeroes to End In-Place

**Level:** Beginner · **Topics:** Arrays, Two Pointers

## Task

Move all 0s to the end while keeping relative order of non-zeros. Implement `moveZeroes(nums)` and export `{ moveZeroes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
moveZeroes([0,1,0,3,12]);
```
Expected output:

```text
[1,3,12,0,0]
```

## Start

1. Open [starter code](../starter/move-zeroes-to-end-in-place.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs move-zeroes-to-end-in-place starter` from the repository root.
4. Review the [sample solution](../solution/move-zeroes-to-end-in-place.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return moveZeroes([0,1,0,3,12]);
  ```

  Expected: `[1,3,12,0,0]`

- **Alternate test case**

  ```js
  return moveZeroes([0]);
  ```

  Expected: `[0]`

- **Edge/boundary case**

  ```js
  return moveZeroes([1,2]);
  ```

  Expected: `[1,2]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
