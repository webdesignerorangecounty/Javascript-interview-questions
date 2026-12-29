# Replace Target Value Deeply in JSON Tree

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `replaceDeep(node, fromVal, toVal)` and export `{ replaceDeep }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/replace-target-value-deeply-in-json-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs replace-target-value-deeply-in-json-tree starter` from the repository root.
4. Review the [sample solution](../solution/replace-target-value-deeply-in-json-tree.cjs) and compare approaches.

## Solution explained

**English:** Recursively copy JSON-like arrays/objects and substitute matching leaf values.

## Example

```js
replaceDeep({ a: 'OLD', b: [1, 'OLD'] }, 'OLD', 'NEW');
```

Expected output:

```text
{"a":"NEW","b":[1,"NEW"]}
```

## Full sample solution

```js
function replaceDeep(node, fromVal, toVal) {
  if (node === fromVal) return toVal;
  if (!node || typeof node !== 'object') return node;
  if (Array.isArray(node)) return node.map((x) => replaceDeep(x, fromVal, toVal));
  const out = {};
  for (const [k, v] of Object.entries(node))
    out[k] = replaceDeep(v, fromVal, toVal);
  return out;
}

module.exports = { replaceDeep };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return replaceDeep({ a: 'OLD', b: [1, 'OLD'] }, 'OLD', 'NEW');
  ```

  Expected: `{"a":"NEW","b":[1,"NEW"]}`

- **Handles alternate/edge case**

  ```js
  return replaceDeep(5, 5, 9);
  ```

  Expected: `9`

- **Handles minimal/empty case**

  ```js
  return replaceDeep(null, 1, 2);
  ```

  Expected: `null`

**Hinglish:** Target primitive match par replacement, arrays/records recurse. Original tree mutate nahi, unmatched values remain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
