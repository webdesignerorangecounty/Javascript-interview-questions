# Validate Binary Search Tree

**Level:** Intermediate · **Topics:** Trees, Recursion

## Task

Check whether binary tree `{ val, left, right }` satisfies BST ordering. Implement `isValidBST(root, min=-Infinity, max=Infinity)` and export `{ isValidBST }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/validate-binary-search-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs validate-binary-search-tree starter` from the repository root.
4. Review the [sample solution](../solution/validate-binary-search-tree.cjs) and compare approaches.

## Solution explained

**English:** Carry valid lower/upper bounds down the tree; each node must be strictly inside its inherited range.

## Example

```js
isValidBST({ val: 2, left: { val: 1 }, right: { val: 3 } });
```

Expected output:

```text
true
```

## Full sample solution

```js
function isValidBST(root, min = -Infinity, max = Infinity) {
  if (!root) return true;
  if (root.val <= min || root.val >= max) return false;
  return (
    isValidBST(root.left, min, root.val) && isValidBST(root.right, root.val, max)
  );
}

module.exports = { isValidBST };
```

## Fixture contract

- **Standard example case**

  ```js
  return isValidBST({ val: 2, left: { val: 1 }, right: { val: 3 } });
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return isValidBST({
    val: 5,
    left: { val: 1 },
    right: { val: 4, left: { val: 3 }, right: { val: 6 } },
  });
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isValidBST(null);
  ```

  Expected: `true`

**Hinglish:** BST sirf parent compare nahi; ancestors ki min/max range maintain. Left upper=node val, right lower=node val.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
