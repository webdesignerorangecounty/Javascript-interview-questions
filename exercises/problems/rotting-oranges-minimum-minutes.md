# Rotting Oranges Minimum Minutes

**Level:** Intermediate · **Topics:** Graphs, BFS

## Task

Find minimum minutes for all fresh oranges (1) to rot (2), or -1. Implement `orangesRotting(grid)` and export `{ orangesRotting }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
orangesRotting([[2,1,1],[1,1,0],[0,1,1]]);
```
Expected output:

```text
4
```

## Start

1. Open [starter code](../starter/rotting-oranges-minimum-minutes.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs rotting-oranges-minimum-minutes starter` from the repository root.
4. Review the [sample solution](../solution/rotting-oranges-minimum-minutes.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return orangesRotting([[2,1,1],[1,1,0],[0,1,1]]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return orangesRotting([[2,1,1],[0,1,1],[1,0,1]]);
  ```

  Expected: `-1`

- **Edge/boundary case**

  ```js
  return orangesRotting([[0,2]]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
