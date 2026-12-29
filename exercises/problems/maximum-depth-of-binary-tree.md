# Maximum Depth of Binary Tree

**Level:** Beginner · **Topics:** Trees, Recursion

## Task

Compute depth of tree node objects `{ val, left, right }`. Implement `maxDepth(root)` and export `{ maxDepth }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-depth-of-binary-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-depth-of-binary-tree starter` from the repository root.
4. Review the [sample solution](../solution/maximum-depth-of-binary-tree.cjs) and compare approaches.

## Solution explained

**English:** Recursively return one plus larger depth of left/right subtree, null depth zero.

## Example

```js
maxDepth({
  val: 3,
  left: { val: 9 },
  right: { val: 20, left: { val: 15 }, right: { val: 7 } },
});
```

Expected output:

```text
3
```

## Full sample solution

```js
function maxDepth(root) {
  if (!root) return 0;
  return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}

module.exports = { maxDepth };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxDepth({
    val: 3,
    left: { val: 9 },
    right: { val: 20, left: { val: 15 }, right: { val: 7 } },
  });
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return maxDepth(null);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maxDepth({ val: 1 });
  ```

  Expected: `1`

**Hinglish:** Leaf node ki depth 1 aur null ki 0 hai. Har parent par deeper child ki depth+1 se root ka maximum depth milta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
