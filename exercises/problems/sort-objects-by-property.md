# Sort Objects By Property

**Level:** Beginner · **Topics:** Arrays, Sorting

## Task

Return a new sorted copy of an object array by `key` ascending. Implement `sortBy(arr, key)` and export `{ sortBy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/sort-objects-by-property.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sort-objects-by-property starter` from the repository root.
4. Review the [sample solution](../solution/sort-objects-by-property.cjs) and compare approaches.

## Solution explained

**English:** Sort a copied array using the specified property as comparator key.

## Example

```js
sortBy([{ n: 3 }, { n: 1 }, { n: 2 }], 'n').map((x) => x.n);
```

Expected output:

```text
[1,2,3]
```

## Full sample solution

```js
function sortBy(arr, key) {
  return [...arr].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0));
}

module.exports = { sortBy };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return sortBy([{ n: 3 }, { n: 1 }, { n: 2 }], 'n').map((x) => x.n);
  ```

  Expected: `[1,2,3]`

- **Handles alternate/edge case**

  ```js
  return sortBy([{ s: 'b' }, { s: 'a' }], 's').map((x) => x.s);
  ```

  Expected: `["a","b"]`

- **Handles minimal/empty case**

  ```js
  return sortBy([], 'n');
  ```

  Expected: `[]`

**Hinglish:** Copy sort mein a[key],b[key] compare karke -1,0,1 return. Original sequence untouched.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
