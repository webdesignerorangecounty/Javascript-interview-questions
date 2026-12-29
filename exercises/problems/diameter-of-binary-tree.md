# Diameter of Binary Tree

**Level:** Beginner · **Topics:** Trees, Recursion

## Task

Return edge length of longest path between any two tree nodes. Implement `diameterOfTree(root)` and export `{ diameterOfTree }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/diameter-of-binary-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs diameter-of-binary-tree starter` from the repository root.
4. Review the [sample solution](../solution/diameter-of-binary-tree.cjs) and compare approaches.

## Solution explained

**English:** Compute subtree heights and maximize left-height plus right-height across every node.

## Example

```js
diameterOfTree({
  val: 1,
  left: { val: 2, left: { val: 4 }, right: { val: 5 } },
  right: { val: 3 },
});
```

Expected output:

```text
3
```

## Full sample solution

```js
function diameterOfTree(root) {
  let best = 0;
  function h(n) {
    if (!n) return 0;
    const l = h(n.left),
      r = h(n.right);
    best = Math.max(best, l + r);
    return 1 + Math.max(l, r);
  }
  h(root);
  return best;
}

module.exports = { diameterOfTree };
```

## Fixture contract

- **Standard example case**

  ```js
  return diameterOfTree({
    val: 1,
    left: { val: 2, left: { val: 4 }, right: { val: 5 } },
    right: { val: 3 },
  });
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return diameterOfTree({ val: 1, left: { val: 2 } });
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return diameterOfTree(null);
  ```

  Expected: `0`

**Hinglish:** Recursive depth calculate karte waqt left+right edges ka largest diameter record karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
