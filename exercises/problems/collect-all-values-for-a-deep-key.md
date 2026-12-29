# Collect All Values for a Deep Key

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `collectKey(obj, targetKey)` and export `{ collectKey }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/collect-all-values-for-a-deep-key.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs collect-all-values-for-a-deep-key starter` from the repository root.
4. Review the [sample solution](../solution/collect-all-values-for-a-deep-key.cjs) and compare approaches.

## Solution explained

**English:** Recursively visit nested records and arrays, gathering each property value with the target key.

## Example

```js
collectKey({ id: 1, children: [{ id: 2 }, { id: 3, nested: { id: 4 } }] }, 'id');
```

Expected output:

```text
[1,2,3,4]
```

## Full sample solution

```js
function collectKey(obj, targetKey) {
  const out = [];
  function walk(x) {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    for (const [k, v] of Object.entries(x)) {
      if (k === targetKey) out.push(v);
      walk(v);
    }
  }
  walk(obj);
  return out;
}

module.exports = { collectKey };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return collectKey(
    { id: 1, children: [{ id: 2 }, { id: 3, nested: { id: 4 } }] },
    'id'
  );
  ```

  Expected: `[1,2,3,4]`

- **Handles alternate/edge case**

  ```js
  return collectKey({ a: 1 }, 'id');
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return collectKey(null, 'id');
  ```

  Expected: `[]`

**Hinglish:** Object entries mein target key equality par value collect, child objects/arrays recurse. Multiple matches output.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
