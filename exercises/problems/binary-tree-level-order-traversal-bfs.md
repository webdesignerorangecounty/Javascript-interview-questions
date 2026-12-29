# Binary Tree Level Order Traversal (BFS)

**Level:** Intermediate · **Topics:** Trees, BFS

## Task

Return level-by-level values array from tree `{ val, left, right }`. Implement `levelOrder(root)` and export `{ levelOrder }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/binary-tree-level-order-traversal-bfs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs binary-tree-level-order-traversal-bfs starter` from the repository root.
4. Review the [sample solution](../solution/binary-tree-level-order-traversal-bfs.cjs) and compare approaches.

## Solution explained

**English:** Use BFS queue, consuming one level's node count before appending its child nodes.

## Example

```js
levelOrder({
  val: 3,
  left: { val: 9 },
  right: { val: 20, left: { val: 15 }, right: { val: 7 } },
});
```

Expected output:

```text
[[3],[9,20],[15,7]]
```

## Full sample solution

```js
function levelOrder(root) {
  if (!root) return [];
  const q = [root],
    out = [];
  while (q.length) {
    const sz = q.length,
      lvl = [];
    for (let i = 0; i < sz; i++) {
      const n = q.shift();
      lvl.push(n.val);
      if (n.left) q.push(n.left);
      if (n.right) q.push(n.right);
    }
    out.push(lvl);
  }
  return out;
}

module.exports = { levelOrder };
```

## Fixture contract

- **Standard example case**

  ```js
  return levelOrder({
    val: 3,
    left: { val: 9 },
    right: { val: 20, left: { val: 15 }, right: { val: 7 } },
  });
  ```

  Expected: `[[3],[9,20],[15,7]]`

- **Alternate test case**

  ```js
  return levelOrder(null);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return levelOrder({ val: 1 });
  ```

  Expected: `[[1]]`

**Hinglish:** Current queue size ek level hai; nodes pop, val list aur children enqueue. Har depth ka separate array.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
