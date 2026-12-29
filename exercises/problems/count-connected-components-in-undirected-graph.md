# Count Connected Components in Undirected Graph

**Level:** Intermediate · **Topics:** Graphs, Union-Find

## Task

Given `n` vertices and undirected edges, return connected components count. Implement `countComponents(n, edges)` and export `{ countComponents }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/count-connected-components-in-undirected-graph.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-connected-components-in-undirected-graph starter` from the repository root.
4. Review the [sample solution](../solution/count-connected-components-in-undirected-graph.cjs) and compare approaches.

## Solution explained

**English:** Build graph adjacency and traverse from each unvisited vertex to count connected components.

## Example

```js
[
  countComponents(5, [
    [0, 1],
    [1, 2],
    [3, 4],
  ]),
  countComponents(4, []),
];
```

Expected output:

```text
[2,4]
```

## Full sample solution

```js
function countComponents(n, edges) {
  const p = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
  let comp = n;
  for (const [u, v] of edges) {
    const pu = find(u),
      pv = find(v);
    if (pu !== pv) {
      p[pu] = pv;
      comp--;
    }
  }
  return comp;
}

module.exports = { countComponents };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    countComponents(5, [
      [0, 1],
      [1, 2],
      [3, 4],
    ]),
    countComponents(4, []),
  ];
  ```

  Expected: `[2,4]`

- **Alternate test case**

  ```js
  return countComponents(3, [
    [0, 1],
    [1, 2],
    [0, 2],
  ]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return countComponents(1, []);
  ```

  Expected: `1`

**Hinglish:** Undirected edges dono sides; unvisited vertex par DFS/BFS and count++. Isolated nodes bhi component.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
