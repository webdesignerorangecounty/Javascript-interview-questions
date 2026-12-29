# Filter Object Keys By Predicate

**Level:** Beginner · **Topics:** Objects

## Task

Implement `filterObject(obj, pred)` and export `{ filterObject }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/filter-object-keys-by-predicate.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs filter-object-keys-by-predicate starter` from the repository root.
4. Review the [sample solution](../solution/filter-object-keys-by-predicate.cjs) and compare approaches.

## Solution explained

**English:** Use an entry predicate to copy matching object properties into a new record.

## Example

```js
filterObject({ a: 10, b: 2, c: 30 }, (v) => v >= 10);
```

Expected output:

```text
{"a":10,"c":30}
```

## Full sample solution

```js
function filterObject(obj, pred) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) if (pred(v, k)) out[k] = v;
  return out;
}

module.exports = { filterObject };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return filterObject({ a: 10, b: 2, c: 30 }, (v) => v >= 10);
  ```

  Expected: `{"a":10,"c":30}`

- **Handles alternate/edge case**

  ```js
  return filterObject({ a: 1 }, () => false);
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return filterObject({}, () => true);
  ```

  Expected: `{}`

**Hinglish:** Callback key/value decide kare retain ya skip. Matching properties output mein same values.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
