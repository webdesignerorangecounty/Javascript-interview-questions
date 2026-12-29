# Flatten Tree Into Preorder Array

**Level:** Intermediate · **Topics:** Trees, Recursion

## Task

Implement `flattenTree(roots)` and export `{ flattenTree }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/flatten-tree-into-preorder-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs flatten-tree-into-preorder-array starter` from the repository root.
4. Review the [sample solution](../solution/flatten-tree-into-preorder-array.cjs) and compare approaches.

## Solution explained

**English:** Recursively visit each node before its children and append its value in preorder.

## Example

```js
flattenTree([
  {
    id: 1,
    children: [
      { id: 2, children: [] },
      { id: 3, children: [{ id: 4, children: [] }] },
    ],
  },
]);
```

Expected output:

```text
[1,2,3,4]
```

## Full sample solution

```js
function flattenTree(roots) {
  const out = [];
  function walk(list) {
    for (const n of list) {
      out.push(n.id);
      if (n.children?.length) walk(n.children);
    }
  }
  walk(roots);
  return out;
}

module.exports = { flattenTree };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return flattenTree([
    {
      id: 1,
      children: [
        { id: 2, children: [] },
        { id: 3, children: [{ id: 4, children: [] }] },
      ],
    },
  ]);
  ```

  Expected: `[1,2,3,4]`

- **Handles alternate/edge case**

  ```js
  return flattenTree([]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return flattenTree([{ id: 9 }]);
  ```

  Expected: `[9]`

**Hinglish:** Parent pehle output, phir children recursive order. Tree flatten se traversal sequence milti hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
