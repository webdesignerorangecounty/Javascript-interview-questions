# Implement LRU Cache (O(1))

**Level:** Advanced · **Topics:** Design, Map

## Task

Write `createLRUCache(capacity)` with `get(key)` (returning `-1` if missing) and `put(key, value)` (evicting least recently used entry when over capacity).

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Do not use external libraries

## Start

1. Open [starter code](../starter/implement-lru-cache-o-1.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-lru-cache-o-1 starter` from the repository root.
4. Review the [sample solution](../solution/implement-lru-cache-o-1.cjs) and compare approaches.

## Solution explained

**English:** Use Map insertion order for recency; refresh accessed entries and remove the oldest on overflow.

## Example

```js
const lru = createLRUCache(2);
lru.put(1, 1);
lru.put(2, 2);
const a = lru.get(1);
lru.put(3, 3);
return [a, lru.get(2), lru.get(3)];
```

Expected output:

```text
[1,-1,3]
```

## Full sample solution

```js
function createLRUCache(capacity) {
  const cache = new Map();
  return {
    get(key) {
      if (!cache.has(key)) return -1;
      const val = cache.get(key);
      cache.delete(key);
      cache.set(key, val);
      return val;
    },
    put(key, value) {
      if (cache.has(key)) cache.delete(key);
      cache.set(key, value);
      if (cache.size > capacity) {
        const oldest = cache.keys().next().value;
        cache.delete(oldest);
      }
    },
  };
}
module.exports = { createLRUCache };
```

## Fixture contract

- **Evicts least recently used item cleanly**

  ```js
  const lru = createLRUCache(2);
  lru.put(1, 1);
  lru.put(2, 2);
  const a = lru.get(1);
  lru.put(3, 3);
  return [a, lru.get(2), lru.get(3)];
  ```

  Expected: `[1,-1,3]`

- **Updates existing key without losing capacity**

  ```js
  const lru = createLRUCache(2);
  lru.put('a', 10);
  lru.put('b', 20);
  lru.put('a', 99);
  lru.put('c', 30);
  return [lru.get('a'), lru.get('b'), lru.get('c')];
  ```

  Expected: `[99,-1,30]`

- **Handles capacity 1**

  ```js
  const lru = createLRUCache(1);
  lru.put(1, 5);
  lru.put(2, 8);
  return [lru.get(1), lru.get(2)];
  ```

  Expected: `[-1,8]`

**Hinglish:** get/put existing key delete-reinsert karke recent banata hai; capacity cross ho toh first Map key evict.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
