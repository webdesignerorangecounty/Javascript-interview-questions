# Invert Object Mapping Key -> Array of Tags

**Level:** Intermediate · **Topics:** Objects, Arrays

## Task

Convert `{ u1: ['js','react'], u2: ['js'] }` into `{ js: ['u1','u2'], react: ['u1'] }`. Implement `invertGroups(obj)` and export `{ invertGroups }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/invert-object-mapping-key-array-of-tags.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs invert-object-mapping-key-array-of-tags starter` from the repository root.
4. Review the [sample solution](../solution/invert-object-mapping-key-array-of-tags.cjs) and compare approaches.

## Solution explained

**English:** For each original key and its tag list, append that key to the tag's output group.

## Example

```js
invertGroups({ a: ['x', 'y'], b: ['y'] });
```

Expected output:

```text
{"x":["a"],"y":["a","b"]}
```

## Full sample solution

```js
function invertGroups(obj) {
  const out = {};
  for (const [k, list] of Object.entries(obj))
    for (const tag of list) (out[tag] ||= []).push(k);
  return out;
}

module.exports = { invertGroups };
```

## Fixture contract

- **Handles standard input**

  ```js
  return invertGroups({ a: ['x', 'y'], b: ['y'] });
  ```

  Expected: `{"x":["a"],"y":["a","b"]}`

- **Handles alternate/edge case**

  ```js
  return invertGroups({});
  ```

  Expected: `{}`

- **Handles boundary case**

  ```js
  return invertGroups({ u: [] });
  ```

  Expected: `{}`

**Hinglish:** Reverse mapping: category->tags list ko tag->categories list mein convert. Shared tag multiple keys collect.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
