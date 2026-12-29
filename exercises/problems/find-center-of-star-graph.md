# Find Center of Star Graph

**Level:** Beginner · **Topics:** Graphs

## Task

Find center node shared across star graph edges in O(1). Implement `findCenter(edges)` and export `{ findCenter }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-center-of-star-graph.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-center-of-star-graph starter` from the repository root.
4. Review the [sample solution](../solution/find-center-of-star-graph.cjs) and compare approaches.

## Solution explained

**English:** Inspect the shared endpoint in first two edges of a valid star graph.

## Example

```js
findCenter([
  [1, 2],
  [2, 3],
  [4, 2],
]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function findCenter(edges) {
  return edges[0][0] === edges[1][0] || edges[0][0] === edges[1][1]
    ? edges[0][0]
    : edges[0][1];
}

module.exports = { findCenter };
```

## Fixture contract

- **Standard example case**

  ```js
  return findCenter([
    [1, 2],
    [2, 3],
    [4, 2],
  ]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findCenter([
    [1, 2],
    [5, 1],
    [1, 3],
    [1, 4],
  ]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return findCenter([
    [7, 9],
    [9, 8],
  ]);
  ```

  Expected: `9`

**Hinglish:** Star graph ki har edge center share karti hai; first two edges ka common vertex center.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
