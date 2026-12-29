# Sum All Node Values in Binary Tree

**Level:** Beginner · **Topics:** Trees

## Task

Compute sum of every node `.val` inside binary tree. Implement `sumTreeVals(root)` and export `{ sumTreeVals }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/sum-all-node-values-in-binary-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sum-all-node-values-in-binary-tree starter` from the repository root.
4. Review the [sample solution](../solution/sum-all-node-values-in-binary-tree.cjs) and compare approaches.

## Solution explained

**English:** Recursively add current node value and both child subtree sums.

## Example

```js
sumTreeVals({ val: 1, left: { val: 2 }, right: { val: 3 } });
```

Expected output:

```text
6
```

## Full sample solution

```js
function sumTreeVals(root) {
  if (!root) return 0;
  return root.val + sumTreeVals(root.left) + sumTreeVals(root.right);
}

module.exports = { sumTreeVals };
```

## Fixture contract

- **Standard example case**

  ```js
  return sumTreeVals({ val: 1, left: { val: 2 }, right: { val: 3 } });
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return sumTreeVals(null);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return sumTreeVals({ val: -5 });
  ```

  Expected: `-5`

**Hinglish:** Null node contributes 0; root val + left sum + right sum se total tree values.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
