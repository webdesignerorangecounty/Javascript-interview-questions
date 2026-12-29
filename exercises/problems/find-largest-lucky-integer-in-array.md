# Find Largest Lucky Integer in Array

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Return largest integer whose value equals its frequency, or `-1`. Implement `findLucky(arr)` and export `{ findLucky }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findLucky([2,2,3,4]);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/find-largest-lucky-integer-in-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-largest-lucky-integer-in-array starter` from the repository root.
4. Review the [sample solution](../solution/find-largest-lucky-integer-in-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findLucky([2,2,3,4]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findLucky([1,2,2,3,3,3]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return findLucky([2,2,2,3,3]);
  ```

  Expected: `-1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
