# Check If Path Exists in Undirected Graph

**Level:** Intermediate · **Topics:** Graphs, BFS

## Task

Determine if valid path exists between `src` and `dst` in `n` vertices. Implement `validPath(n, edges, src, dst)` and export `{ validPath }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-if-path-exists-in-undirected-graph.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-if-path-exists-in-undirected-graph starter` from the repository root.
4. Review the [sample solution](../solution/check-if-path-exists-in-undirected-graph.cjs) and compare approaches.

## Solution explained

**English:** Build undirected adjacency and perform graph traversal from source to destination.

## Example

```js
validPath(
  3,
  [
    [0, 1],
    [1, 2],
    [2, 0],
  ],
  0,
  2
);
```

Expected output:

```text
true
```

## Full sample solution

```js
function validPath(n, edges, src, dst) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const seen = new Set([src]),
    q = [src];
  while (q.length) {
    const u = q.shift();
    if (u === dst) return true;
    for (const v of adj[u])
      if (!seen.has(v)) {
        seen.add(v);
        q.push(v);
      }
  }
  return false;
}

module.exports = { validPath };
```

## Fixture contract

- **Standard example case**

  ```js
  return validPath(
    3,
    [
      [0, 1],
      [1, 2],
      [2, 0],
    ],
    0,
    2
  );
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return validPath(
    6,
    [
      [0, 1],
      [0, 2],
      [3, 5],
      [5, 4],
      [4, 3],
    ],
    0,
    5
  );
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return validPath(1, [], 0, 0);
  ```

  Expected: `true`

**Hinglish:** Dono directions edges store, visited nodes mark karke BFS/DFS. Destination reachable true.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
