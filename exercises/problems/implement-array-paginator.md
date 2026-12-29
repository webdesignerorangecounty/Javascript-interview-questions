# Implement Array Paginator

**Level:** Beginner · **Topics:** Arrays

## Task

Return `{ items, page, totalPages }` for a given `page` and `pageSize`. Implement `paginate(arr, page = 1, pageSize = 5)` and export `{ paginate }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-array-paginator.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-array-paginator starter` from the repository root.
4. Review the [sample solution](../solution/implement-array-paginator.cjs) and compare approaches.

## Solution explained

**English:** Calculate page count, clamp page, slice requested segment and report metadata.

## Example

```js
paginate([1, 2, 3, 4, 5], 2, 2);
```

Expected output:

```text
{"items":[3,4],"page":2,"totalPages":3}
```

## Full sample solution

```js
function paginate(arr, page = 1, pageSize = 5) {
  const totalPages = Math.max(1, Math.ceil(arr.length / pageSize));
  const p = Math.min(Math.max(1, page), totalPages);
  const start = (p - 1) * pageSize;
  return { items: arr.slice(start, start + pageSize), page: p, totalPages };
}

module.exports = { paginate };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return paginate([1, 2, 3, 4, 5], 2, 2);
  ```

  Expected: `{"items":[3,4],"page":2,"totalPages":3}`

- **Handles alternate/edge case**

  ```js
  return paginate([1, 2], 5, 2);
  ```

  Expected: `{"items":[1,2],"page":1,"totalPages":1}`

- **Handles minimal/empty case**

  ```js
  return paginate([], 1, 5);
  ```

  Expected: `{"items":[],"page":1,"totalPages":1}`

**Hinglish:** Array length/pageSize ceiling se total pages; requested page 1..total bound. Offset se items slice aur page stats.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
