# Unique Array Elements By Key

**Level:** Beginner · **Topics:** Arrays, Set

## Task

Deduplicate an array using a selector key or callback. Implement `uniqBy(arr, by)` and export `{ uniqBy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/unique-array-elements-by-key.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs unique-array-elements-by-key starter` from the repository root.
4. Review the [sample solution](../solution/unique-array-elements-by-key.cjs) and compare approaches.

## Solution explained

**English:** Derive a deduplication key for each value; retain the first occurrence of each key.

## Example

```js
uniqBy([{ id: 1 }, { id: 2 }, { id: 1 }], 'id').length;
```

Expected output:

```text
2
```

## Full sample solution

```js
function uniqBy(arr, by) {
  const seen = new Set();
  const res = [];
  for (const item of arr) {
    const k = typeof by === 'function' ? by(item) : item[by];
    if (!seen.has(k)) {
      seen.add(k);
      res.push(item);
    }
  }
  return res;
}

module.exports = { uniqBy };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return uniqBy([{ id: 1 }, { id: 2 }, { id: 1 }], 'id').length;
  ```

  Expected: `2`

- **Handles alternate/edge case**

  ```js
  return uniqBy([1.1, 1.9, 2.2], Math.floor);
  ```

  Expected: `[1.1,2.2]`

- **Handles minimal/empty case**

  ```js
  return uniqBy([], 'id');
  ```

  Expected: `[]`

**Hinglish:** Callback/property se unique key banao. Seen Set mein absent key ki first item output mein push.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
