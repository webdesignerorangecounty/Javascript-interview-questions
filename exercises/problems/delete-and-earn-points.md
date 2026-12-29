# Delete and Earn Points

**Level:** Intermediate · **Topics:** Dynamic Programming

## Task

Picking value `x` earns `x` points and deletes `x-1` and `x+1`. Maximize points. Implement `deleteAndEarn(nums)` and export `{ deleteAndEarn }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
deleteAndEarn([3,4,2]);
```
Expected output:

```text
6
```

## Start

1. Open [starter code](../starter/delete-and-earn-points.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs delete-and-earn-points starter` from the repository root.
4. Review the [sample solution](../solution/delete-and-earn-points.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return deleteAndEarn([3,4,2]);
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return deleteAndEarn([2,2,3,3,3,4]);
  ```

  Expected: `9`

- **Edge/boundary case**

  ```js
  return deleteAndEarn([]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
