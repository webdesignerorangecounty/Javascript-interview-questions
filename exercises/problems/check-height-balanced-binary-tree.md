# Check Height-Balanced Binary Tree

**Level:** Beginner · **Topics:** Trees, Recursion

## Task

Return true if left and right subtrees of every node differ in height by at most 1. Implement `isBalancedTree(root)` and export `{ isBalancedTree }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-height-balanced-binary-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-height-balanced-binary-tree starter` from the repository root.
4. Review the [sample solution](../solution/check-height-balanced-binary-tree.cjs) and compare approaches.

## Solution explained

**English:** Compute height while detecting any subtree height difference beyond one.

## Example

```js
isBalancedTree({
  val: 3,
  left: { val: 9 },
  right: { val: 20, left: { val: 15 }, right: { val: 7 } },
});
```

Expected output:

```text
true
```

## Full sample solution

```js
function isBalancedTree(root) {
  function h(n) {
    if (!n) return 0;
    const l = h(n.left);
    if (l === -1) return -1;
    const r = h(n.right);
    if (r === -1 || Math.abs(l - r) > 1) return -1;
    return 1 + Math.max(l, r);
  }
  return h(root) !== -1;
}

module.exports = { isBalancedTree };
```

## Fixture contract

- **Standard example case**

  ```js
  return isBalancedTree({
    val: 3,
    left: { val: 9 },
    right: { val: 20, left: { val: 15 }, right: { val: 7 } },
  });
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return isBalancedTree({ val: 1, left: { val: 2, left: { val: 3 } } });
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isBalancedTree(null);
  ```

  Expected: `true`

**Hinglish:** Recursive left/right heights compare karo. Difference ek se bada ho toh subtree unbalanced hai, failure parent tak propagate karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
