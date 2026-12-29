# Max Area of Island

**Level:** Intermediate · **Topics:** Matrix, Graphs

## Task

Find area of largest island of 1s in binary grid. Implement `maxAreaOfIsland(grid)` and export `{ maxAreaOfIsland }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
maxAreaOfIsland([[0,0,1,0,0],[0,1,1,1,0],[0,0,1,0,0]]);
```
Expected output:

```text
5
```

## Start

1. Open [starter code](../starter/max-area-of-island.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-area-of-island starter` from the repository root.
4. Review the [sample solution](../solution/max-area-of-island.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return maxAreaOfIsland([[0,0,1,0,0],[0,1,1,1,0],[0,0,1,0,0]]);
  ```

  Expected: `5`

- **Alternate test case**

  ```js
  return maxAreaOfIsland([[0,0]]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maxAreaOfIsland([[1]]);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
