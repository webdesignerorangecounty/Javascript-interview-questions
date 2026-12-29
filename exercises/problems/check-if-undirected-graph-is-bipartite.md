# Check If Undirected Graph Is Bipartite

**Level:** Intermediate · **Topics:** Graphs, BFS

## Task

Return true if adjacency list graph nodes can be 2-colored cleanly. Implement `isBipartite(adj)` and export `{ isBipartite }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty and boundary inputs cleanly

## Example

```js
[isBipartite([[1,3],[0,2],[1,3],[0,2]]), isBipartite([[1,2,3],[0,2],[0,1,3],[0,2]])];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/check-if-undirected-graph-is-bipartite.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-if-undirected-graph-is-bipartite starter` from the repository root.
4. Review the [sample solution](../solution/check-if-undirected-graph-is-bipartite.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [isBipartite([[1,3],[0,2],[1,3],[0,2]]), isBipartite([[1,2,3],[0,2],[0,1,3],[0,2]])];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isBipartite([[]]);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isBipartite([[1],[0]]);
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
