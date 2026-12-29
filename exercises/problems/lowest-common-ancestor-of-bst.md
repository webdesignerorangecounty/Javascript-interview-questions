# Lowest Common Ancestor of BST

**Level:** Intermediate · **Topics:** Trees

## Task

Find lowest common ancestor value of nodes `p` and `q` in BST. Implement `lowestCommonAncestorBST(root, p, q)` and export `{ lowestCommonAncestorBST }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
lowestCommonAncestorBST({val:6,left:{val:2,left:{val:0},right:{val:4}},right:{val:8}}, 2, 8);
```
Expected output:

```text
6
```

## Start

1. Open [starter code](../starter/lowest-common-ancestor-of-bst.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs lowest-common-ancestor-of-bst starter` from the repository root.
4. Review the [sample solution](../solution/lowest-common-ancestor-of-bst.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return lowestCommonAncestorBST({val:6,left:{val:2,left:{val:0},right:{val:4}},right:{val:8}}, 2, 8);
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return lowestCommonAncestorBST({val:6,left:{val:2,left:{val:0},right:{val:4}},right:{val:8}}, 0, 4);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return lowestCommonAncestorBST({val:2,left:{val:1}}, 2, 1);
  ```

  Expected: `2`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
