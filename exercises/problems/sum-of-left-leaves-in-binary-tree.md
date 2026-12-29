# Sum of Left Leaves in Binary Tree

**Level:** Beginner · **Topics:** Trees, Recursion

## Task

Sum values of all left leaves in binary tree `{ val, left, right }`. Implement `sumOfLeftLeaves(root)` and export `{ sumOfLeftLeaves }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/sum-of-left-leaves-in-binary-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sum-of-left-leaves-in-binary-tree starter` from the repository root.
4. Review the [sample solution](../solution/sum-of-left-leaves-in-binary-tree.cjs) and compare approaches.

## Solution explained

**English:** Walk the binary tree, adding a leaf value only when it is reached as a left child.

## Example

```js
sumOfLeftLeaves({
  val: 3,
  left: { val: 9 },
  right: { val: 20, left: { val: 15 }, right: { val: 7 } },
});
```

Expected output:

```text
24
```

## Full sample solution

```js
function sumOfLeftLeaves(root) {
  if (!root) return 0;
  let s = 0;
  if (root.left && !root.left.left && !root.left.right) s += root.left.val;
  return s + sumOfLeftLeaves(root.left) + sumOfLeftLeaves(root.right);
}

module.exports = { sumOfLeftLeaves };
```

## Fixture contract

- **Standard example case**

  ```js
  return sumOfLeftLeaves({
    val: 3,
    left: { val: 9 },
    right: { val: 20, left: { val: 15 }, right: { val: 7 } },
  });
  ```

  Expected: `24`

- **Alternate test case**

  ```js
  return sumOfLeftLeaves({ val: 1 });
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return sumOfLeftLeaves(null);
  ```

  Expected: `0`

**Hinglish:** Left child leaf check (no child). Root/rightness ke leaves add nahi, remaining subtrees traverse.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
