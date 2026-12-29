# List All Leaf Key Paths

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `listPaths(obj, prefix = '')` and export `{ listPaths }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/list-all-leaf-key-paths.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs list-all-leaf-key-paths starter` from the repository root.
4. Review the [sample solution](../solution/list-all-leaf-key-paths.cjs) and compare approaches.

## Solution explained

**English:** Walk nested records building dot-separated prefixes; treat arrays and primitive values as terminal leaves.

## Example

```js
listPaths({ user: { name: 'M', id: 1 }, active: true });
```

Expected output:

```text
["user.name","user.id","active"]
```

## Full sample solution

```js
function listPaths(obj, prefix = '') {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj))
    return prefix ? [prefix] : [];
  const out = [];
  for (const [k, v] of Object.entries(obj))
    out.push(...listPaths(v, prefix ? prefix + '.' + k : k));
  return out;
}

module.exports = { listPaths };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return listPaths({ user: { name: 'M', id: 1 }, active: true });
  ```

  Expected: `["user.name","user.id","active"]`

- **Handles alternate/edge case**

  ```js
  return listPaths({});
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return listPaths({ a: { b: [1, 2] } });
  ```

  Expected: `["a.b"]`

**Hinglish:** Each property path parent.key bana kar recurse. Leaf ya array reached toh path output, empty record no leaf.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
