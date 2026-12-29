# Course Schedule Cycle Detection

**Level:** Intermediate · **Topics:** Graphs, Topological Sort

## Task

Return true if all `numCourses` can be finished given `[course, prereq]` edges. Implement `canFinish(n, prereqs)` and export `{ canFinish }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/course-schedule-cycle-detection.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs course-schedule-cycle-detection starter` from the repository root.
4. Review the [sample solution](../solution/course-schedule-cycle-detection.cjs) and compare approaches.

## Solution explained

**English:** Topologically process zero-indegree courses and compare processed count with total.

## Example

```js
canFinish(2, [[1, 0]]);
```

Expected output:

```text
true
```

## Full sample solution

```js
function canFinish(n, prereqs) {
  const adj = Array.from({ length: n }, () => []),
    ind = new Array(n).fill(0);
  for (const [a, b] of prereqs) {
    adj[b].push(a);
    ind[a]++;
  }
  const q = [];
  for (let i = 0; i < n; i++) if (!ind[i]) q.push(i);
  let done = 0;
  while (q.length) {
    const u = q.shift();
    done++;
    for (const v of adj[u]) if (--ind[v] === 0) q.push(v);
  }
  return done === n;
}

module.exports = { canFinish };
```

## Fixture contract

- **Standard example case**

  ```js
  return canFinish(2, [[1, 0]]);
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return canFinish(2, [
    [1, 0],
    [0, 1],
  ]);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return canFinish(3, []);
  ```

  Expected: `true`

**Hinglish:** Prerequisite edges aur indegree banao. Zero indegree queue process se unlocked courses add; count<n means cycle.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
