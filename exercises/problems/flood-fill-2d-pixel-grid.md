# Flood Fill 2D Pixel Grid

**Level:** Beginner · **Topics:** Matrix, Graphs

## Task

Recolor connected 4-directional region starting at `(sr, sc)` to `color`. Implement `floodFill(img, sr, sc, color)` and export `{ floodFill }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
floodFill([[1,1,1],[1,1,0],[1,0,1]], 1, 1, 2);
```
Expected output:

```text
[[2,2,2],[2,2,0],[2,0,1]]
```

## Start

1. Open [starter code](../starter/flood-fill-2d-pixel-grid.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs flood-fill-2d-pixel-grid starter` from the repository root.
4. Review the [sample solution](../solution/flood-fill-2d-pixel-grid.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return floodFill([[1,1,1],[1,1,0],[1,0,1]], 1, 1, 2);
  ```

  Expected: `[[2,2,2],[2,2,0],[2,0,1]]`

- **Alternate test case**

  ```js
  return floodFill([[0,0,0],[0,0,0]], 0, 0, 0);
  ```

  Expected: `[[0,0,0],[0,0,0]]`

- **Edge/boundary case**

  ```js
  return floodFill([[1]], 0, 0, 9);
  ```

  Expected: `[[9]]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
