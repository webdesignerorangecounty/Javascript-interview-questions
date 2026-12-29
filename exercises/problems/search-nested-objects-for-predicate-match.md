# Search Nested Objects For Predicate Match

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `findDeep(obj, pred)` and export `{ findDeep }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/search-nested-objects-for-predicate-match.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs search-nested-objects-for-predicate-match starter` from the repository root.
4. Review the [sample solution](../solution/search-nested-objects-for-predicate-match.cjs) and compare approaches.

## Solution explained

**English:** Test current value first, then recursively search nested values until a predicate match appears.

## Example

```js
findDeep({ a: [{ id: 1 }, { id: 2, ok: true }] }, (x) => x && x.ok === true);
```

Expected output:

```text
{"id":2,"ok":true}
```

## Full sample solution

```js
function findDeep(obj, pred) {
  if (pred(obj)) return obj;
  if (!obj || typeof obj !== 'object') return null;
  const vals = Array.isArray(obj) ? obj : Object.values(obj);
  for (const v of vals) {
    const found = findDeep(v, pred);
    if (found !== null) return found;
  }
  return null;
}

module.exports = { findDeep };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return findDeep(
    { a: [{ id: 1 }, { id: 2, ok: true }] },
    (x) => x && x.ok === true
  );
  ```

  Expected: `{"id":2,"ok":true}`

- **Handles alternate/edge case**

  ```js
  return findDeep({ a: 1 }, (x) => x === 99);
  ```

  Expected: `null`

- **Handles minimal/empty case**

  ```js
  return findDeep(null, () => false);
  ```

  Expected: `null`

**Hinglish:** DFS mein current object pred satisfy toh return; otherwise children search. No match null (null sentinel contract).

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
