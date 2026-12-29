# Find Nearest Valid Point Sharing X or Y

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Among points sharing `x` or `y`, return index with smallest Manhattan distance, else `-1`. Implement `nearestValidPoint(x, y, pts)` and export `{ nearestValidPoint }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
nearestValidPoint(3,4,[[1,2],[3,1],[2,4],[2,3],[4,4]]);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/find-nearest-valid-point-sharing-x-or-y.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-nearest-valid-point-sharing-x-or-y starter` from the repository root.
4. Review the [sample solution](../solution/find-nearest-valid-point-sharing-x-or-y.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return nearestValidPoint(3,4,[[1,2],[3,1],[2,4],[2,3],[4,4]]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return nearestValidPoint(3,4,[[3,4]]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return nearestValidPoint(3,4,[[2,3]]);
  ```

  Expected: `-1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
