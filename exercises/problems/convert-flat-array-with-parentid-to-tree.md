# Convert Flat Array With parentId To Tree

**Level:** Advanced · **Topics:** Objects, Trees

## Task

Implement `buildTree(nodes)` and export `{ buildTree }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/convert-flat-array-with-parentid-to-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-flat-array-with-parentid-to-tree starter` from the repository root.
4. Review the [sample solution](../solution/convert-flat-array-with-parentid-to-tree.cjs) and compare approaches.

## Solution explained

**English:** Create all ID-indexed nodes first, then attach children to parents and collect root objects.

## Example

```js
const t = buildTree([
  { id: 1, parentId: null },
  { id: 2, parentId: 1 },
  { id: 3, parentId: 1 },
]);
return [t.length, t[0].children.length];
```

Expected output:

```text
[1,2]
```

## Full sample solution

```js
function buildTree(nodes) {
  const map = {},
    roots = [];
  nodes.forEach((n) => {
    map[n.id] = { ...n, children: [] };
  });
  nodes.forEach((n) => {
    if (n.parentId == null) roots.push(map[n.id]);
    else map[n.parentId]?.children.push(map[n.id]);
  });
  return roots;
}

module.exports = { buildTree };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const t = buildTree([
    { id: 1, parentId: null },
    { id: 2, parentId: 1 },
    { id: 3, parentId: 1 },
  ]);
  return [t.length, t[0].children.length];
  ```

  Expected: `[1,2]`

- **Handles alternate/edge case**

  ```js
  return buildTree([]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return buildTree([{ id: 5, parentId: null }])[0].children;
  ```

  Expected: `[]`

**Hinglish:** Pehle har id ke liye node aur empty children banao; parentId se child attach karo. Null parentId root list mein jata hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
