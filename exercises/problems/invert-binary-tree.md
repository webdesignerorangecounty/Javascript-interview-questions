# Invert Binary Tree

**Level:** Beginner · **Topics:** Trees, Recursion

## Task

Mirror a binary tree `{ val, left, right }` recursively. Implement `invertTree(root)` and export `{ invertTree }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
invertTree({val:2,left:{val:1},right:{val:3}});
```
Expected output:

```text
{"val":2,"left":{"val":3,"left":null,"right":null},"right":{"val":1,"left":null,"right":null}}
```

## Start

1. Open [starter code](../starter/invert-binary-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs invert-binary-tree starter` from the repository root.
4. Review the [sample solution](../solution/invert-binary-tree.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return invertTree({val:2,left:{val:1},right:{val:3}});
  ```

  Expected: `{"val":2,"left":{"val":3,"left":null,"right":null},"right":{"val":1,"left":null,"right":null}}`

- **Alternate test case**

  ```js
  return invertTree(null);
  ```

  Expected: `null`

- **Edge/boundary case**

  ```js
  return invertTree({val:1});
  ```

  Expected: `{"val":1,"left":null,"right":null}`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
