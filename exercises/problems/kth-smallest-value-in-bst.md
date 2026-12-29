# Kth Smallest Value in BST

**Level:** Intermediate · **Topics:** Trees

## Task

Find the `k`th smallest value in BST `{ val, left, right }` using inorder traversal. Implement `kthSmallestBST(root, k)` and export `{ kthSmallestBST }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
kthSmallestBST({val:3,left:{val:1,right:{val:2}},right:{val:4}}, 1);
```
Expected output:

```text
1
```

## Start

1. Open [starter code](../starter/kth-smallest-value-in-bst.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs kth-smallest-value-in-bst starter` from the repository root.
4. Review the [sample solution](../solution/kth-smallest-value-in-bst.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return kthSmallestBST({val:3,left:{val:1,right:{val:2}},right:{val:4}}, 1);
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return kthSmallestBST({val:5,left:{val:3,left:{val:2},right:{val:4}},right:{val:6}}, 3);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return kthSmallestBST({val:1}, 1);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
