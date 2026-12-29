# Validate Binary Search Tree

**Level:** Intermediate · **Topics:** Trees, Recursion

## Task

Check whether binary tree `{ val, left, right }` satisfies BST ordering. Implement `isValidBST(root, min=-Infinity, max=Infinity)` and export `{ isValidBST }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
isValidBST({val:2,left:{val:1},right:{val:3}});
```
Expected output:

```text
true
```

## Start

1. Open [starter code](../starter/validate-binary-search-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs validate-binary-search-tree starter` from the repository root.
4. Review the [sample solution](../solution/validate-binary-search-tree.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return isValidBST({val:2,left:{val:1},right:{val:3}});
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return isValidBST({val:5,left:{val:1},right:{val:4,left:{val:3},right:{val:6}}});
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isValidBST(null);
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
