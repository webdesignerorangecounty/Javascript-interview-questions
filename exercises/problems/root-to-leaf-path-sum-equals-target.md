# Root-to-Leaf Path Sum Equals Target

**Level:** Beginner · **Topics:** Trees, Recursion

## Task

Return true if tree has a root-to-leaf path summing to `target`. Implement `hasPathSum(root, target)` and export `{ hasPathSum }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/root-to-leaf-path-sum-equals-target.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs root-to-leaf-path-sum-equals-target starter` from the repository root.
4. Review the [sample solution](../solution/root-to-leaf-path-sum-equals-target.cjs) and compare approaches.

## Solution explained

**English:** Subtract node value from remaining target and accept only at a leaf with zero remainder.

## Example

```js
hasPathSum(
  {
    val: 5,
    left: { val: 4, left: { val: 11, left: { val: 7 }, right: { val: 2 } } },
    right: { val: 8 },
  },
  22
);
```

Expected output:

```text
true
```

## Full sample solution

```js
function hasPathSum(root, target) {
  if (!root) return false;
  if (!root.left && !root.right) return root.val === target;
  return (
    hasPathSum(root.left, target - root.val) ||
    hasPathSum(root.right, target - root.val)
  );
}

module.exports = { hasPathSum };
```

## Fixture contract

- **Standard example case**

  ```js
  return hasPathSum(
    {
      val: 5,
      left: { val: 4, left: { val: 11, left: { val: 7 }, right: { val: 2 } } },
      right: { val: 8 },
    },
    22
  );
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return hasPathSum({ val: 1, left: { val: 2 }, right: { val: 3 } }, 5);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return hasPathSum(null, 0);
  ```

  Expected: `false`

**Hinglish:** Root-to-leaf path mein node values target se subtract; leaf par balance zero toh true. Intermediate zero enough nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
