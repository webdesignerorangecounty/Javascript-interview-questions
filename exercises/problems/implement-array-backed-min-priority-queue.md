# Implement Array-Backed Min Priority Queue

**Level:** Intermediate · **Topics:** Data Structures, Heaps

## Task

Support `push(v)` and `pop()` always removing minimum element cleanly. Implement `createMinPQ()` and export `{ createMinPQ }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Example

```js
const pq=createMinPQ(); [5,1,3,2].forEach(x=>pq.push(x)); return [pq.pop(), pq.pop(), pq.size()];
```
Expected output:

```text
[1,2,2]
```

## Start

1. Open [starter code](../starter/implement-array-backed-min-priority-queue.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-array-backed-min-priority-queue starter` from the repository root.
4. Review the [sample solution](../solution/implement-array-backed-min-priority-queue.cjs) and compare approaches.

## Fixture contract

- **Handles standard input**

  ```js
  const pq=createMinPQ(); [5,1,3,2].forEach(x=>pq.push(x)); return [pq.pop(), pq.pop(), pq.size()];
  ```

  Expected: `[1,2,2]`

- **Handles alternate/edge case**

  ```js
  return createMinPQ().pop();
  ```

  Expected: `null`

- **Handles boundary case**

  ```js
  const pq=createMinPQ(); pq.push(9); return pq.pop();
  ```

  Expected: `9`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
