# Same Binary Tree Check

**Level:** Beginner · **Topics:** Trees, Recursion

## Task

Return true if two binary trees have identical structure and values. Implement `isSameTree(a, b)` and export `{ isSameTree }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/same-binary-tree-check.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs same-binary-tree-check starter` from the repository root.
4. Review the [sample solution](../solution/same-binary-tree-check.cjs) and compare approaches.

## Solution explained

**English:** Compare paired nodes recursively, requiring identical structure and values.

## Example

```js
isSameTree({ val: 1, left: { val: 2 } }, { val: 1, left: { val: 2 } });
```

Expected output:

```text
true
```

## Full sample solution

```js
function isSameTree(a, b) {
  if (!a && !b) return true;
  if (!a || !b || a.val !== b.val) return false;
  return isSameTree(a.left, b.left) && isSameTree(a.right, b.right);
}

module.exports = { isSameTree };
```

## Fixture contract

- **Standard example case**

  ```js
  return isSameTree({ val: 1, left: { val: 2 } }, { val: 1, left: { val: 2 } });
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return isSameTree({ val: 1, left: { val: 2 } }, { val: 1, right: { val: 2 } });
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isSameTree(null, null);
  ```

  Expected: `true`

**Hinglish:** Dono null true, ek null false; val aur left-left/right-right recursively equal check.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
