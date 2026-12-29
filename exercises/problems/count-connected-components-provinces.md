# Count Connected Components (Provinces)

**Level:** Intermediate · **Topics:** Graphs

## Task

Count connected city groups from n×n adjacency matrix `isConnected`. Implement `findProvinces(mat)` and export `{ findProvinces }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findProvinces([[1,1,0],[1,1,0],[0,0,1]]);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/count-connected-components-provinces.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-connected-components-provinces starter` from the repository root.
4. Review the [sample solution](../solution/count-connected-components-provinces.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findProvinces([[1,1,0],[1,1,0],[0,0,1]]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findProvinces([[1,0,0],[0,1,0],[0,0,1]]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return findProvinces([[1]]);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
