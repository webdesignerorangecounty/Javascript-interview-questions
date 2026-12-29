# Binary Tree Right Side View

**Level:** Intermediate · **Topics:** Trees, BFS

## Task

Return values visible from the right side top-to-bottom. Implement `rightSideView(root)` and export `{ rightSideView }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/binary-tree-right-side-view.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs binary-tree-right-side-view starter` from the repository root.
4. Review the [sample solution](../solution/binary-tree-right-side-view.cjs) and compare approaches.

## Solution explained

**English:** Traverse tree level by level and record the final node value of each breadth-first layer.

## Example

```js
rightSideView({
  val: 1,
  left: { val: 2, right: { val: 5 } },
  right: { val: 3, right: { val: 4 } },
});
```

Expected output:

```text
[1,3,4]
```

## Full sample solution

```js
function rightSideView(root) {
  if (!root) return [];
  const q = [root],
    out = [];
  while (q.length) {
    const sz = q.length;
    for (let i = 0; i < sz; i++) {
      const n = q.shift();
      if (i === sz - 1) out.push(n.val);
      if (n.left) q.push(n.left);
      if (n.right) q.push(n.right);
    }
  }
  return out;
}

module.exports = { rightSideView };
```

## Fixture contract

- **Standard example case**

  ```js
  return rightSideView({
    val: 1,
    left: { val: 2, right: { val: 5 } },
    right: { val: 3, right: { val: 4 } },
  });
  ```

  Expected: `[1,3,4]`

- **Alternate test case**

  ```js
  return rightSideView(null);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return rightSideView({ val: 1, left: { val: 2 } });
  ```

  Expected: `[1,2]`

**Hinglish:** BFS mein har level ka size pehle save karo; us level ke last visited node ki value right-side view mein add.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
