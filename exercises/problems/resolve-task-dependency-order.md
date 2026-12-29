# Resolve Task Dependency Order

**Level:** Advanced · **Topics:** Graphs, Algorithms

## Task

Implement `resolveOrder(deps)` and export `{ resolveOrder }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/resolve-task-dependency-order.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs resolve-task-dependency-order starter` from the repository root.
4. Review the [sample solution](../solution/resolve-task-dependency-order.cjs) and compare approaches.

## Solution explained

**English:** Depth-first visit each dependency before its task using visited and visiting sets; throw on a back edge.

## Example

```js
resolveOrder({ app: ['db', 'auth'], auth: ['db'], db: [] });
```

Expected output:

```text
["db","auth","app"]
```

## Full sample solution

```js
function resolveOrder(deps) {
  const res = [],
    visited = new Set(),
    visiting = new Set();
  function dfs(n) {
    if (visiting.has(n)) throw new Error('Cycle');
    if (visited.has(n)) return;
    visiting.add(n);
    for (const d of deps[n] || []) dfs(d);
    visiting.delete(n);
    visited.add(n);
    res.push(n);
  }
  for (const k of Object.keys(deps)) dfs(k);
  return res;
}

module.exports = { resolveOrder };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return resolveOrder({ app: ['db', 'auth'], auth: ['db'], db: [] });
  ```

  Expected: `["db","auth","app"]`

- **Handles alternate/edge case**

  ```js
  return resolveOrder({ a: [] });
  ```

  Expected: `["a"]`

- **Handles minimal/empty case**

  ```js
  try {
    resolveOrder({ a: ['b'], b: ['a'] });
    return false;
  } catch {
    return true;
  }
  ```

  Expected: `true`

**Hinglish:** DFS mein dependency pehle resolve karo. visiting Set mein current node dobara mila toh cycle error; visited task repeat mat karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
