# Search Nested Objects For Predicate Match

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `findDeep(obj, pred)` and export `{ findDeep }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
findDeep({a:[{id:1},{id:2, ok:true}]}, x => x && x.ok === true);
```
Expected output:

```text
{"id":2,"ok":true}
```

## Start

1. Open [starter code](../starter/search-nested-objects-for-predicate-match.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs search-nested-objects-for-predicate-match starter` from the repository root.
4. Review the [sample solution](../solution/search-nested-objects-for-predicate-match.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return findDeep({a:[{id:1},{id:2, ok:true}]}, x => x && x.ok === true);
  ```

  Expected: `{"id":2,"ok":true}`

- **Handles alternate/edge case**

  ```js
  return findDeep({a:1}, x => x === 99);
  ```

  Expected: `null`

- **Handles minimal/empty case**

  ```js
  return findDeep(null, () => false);
  ```

  Expected: `null`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
