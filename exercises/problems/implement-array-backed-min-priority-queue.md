# Implement Array-Backed Min Priority Queue

**Level:** Intermediate · **Topics:** Data Structures, Heaps

## Task

Support `push(v)` and `pop()` always removing minimum element cleanly. Implement `createMinPQ()` and export `{ createMinPQ }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/implement-array-backed-min-priority-queue.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-array-backed-min-priority-queue starter` from the repository root.
4. Review the [sample solution](../solution/implement-array-backed-min-priority-queue.cjs) and compare approaches.

## Solution explained

**English:** Maintain array-backed min heap using bubble-up on push and sift-down on pop.

## Example

```js
const pq = createMinPQ();
[5, 1, 3, 2].forEach((x) => pq.push(x));
return [pq.pop(), pq.pop(), pq.size()];
```

Expected output:

```text
[1,2,2]
```

## Full sample solution

```js
function createMinPQ() {
  const h = [];
  return {
    push(v) {
      h.push(v);
      let i = h.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p] <= h[i]) break;
        [h[p], h[i]] = [h[i], h[p]];
        i = p;
      }
    },
    pop() {
      if (!h.length) return null;
      const top = h[0],
        last = h.pop();
      if (h.length) {
        h[0] = last;
        let i = 0;
        while (true) {
          let l = 2 * i + 1,
            r = 2 * i + 2,
            s = i;
          if (l < h.length && h[l] < h[s]) s = l;
          if (r < h.length && h[r] < h[s]) s = r;
          if (s === i) break;
          [h[i], h[s]] = [h[s], h[i]];
          i = s;
        }
      }
      return top;
    },
    size: () => h.length,
  };
}

module.exports = { createMinPQ };
```

## Fixture contract

- **Handles standard input**

  ```js
  const pq = createMinPQ();
  [5, 1, 3, 2].forEach((x) => pq.push(x));
  return [pq.pop(), pq.pop(), pq.size()];
  ```

  Expected: `[1,2,2]`

- **Handles alternate/edge case**

  ```js
  return createMinPQ().pop();
  ```

  Expected: `null`

- **Handles boundary case**

  ```js
  const pq = createMinPQ();
  pq.push(9);
  return pq.pop();
  ```

  Expected: `9`

**Hinglish:** New item end aur parent se swap until heap valid. Pop root minimum, last root par move aur smaller child se sift.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
