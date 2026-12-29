# Check Symmetric Mirror Tree

**Level:** Beginner · **Topics:** Trees, Recursion

## Task

Determine if binary tree `{ val, left, right }` is a mirror of itself. Implement `isSymmetric(root)` and export `{ isSymmetric }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
isSymmetric({val:1,left:{val:2,left:{val:3},right:{val:4}},right:{val:2,left:{val:4},right:{val:3}}});
```
Expected output:

```text
true
```

## Start

1. Open [starter code](../starter/check-symmetric-mirror-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-symmetric-mirror-tree starter` from the repository root.
4. Review the [sample solution](../solution/check-symmetric-mirror-tree.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return isSymmetric({val:1,left:{val:2,left:{val:3},right:{val:4}},right:{val:2,left:{val:4},right:{val:3}}});
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return isSymmetric({val:1,left:{val:2,right:{val:3}},right:{val:2,right:{val:3}}});
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isSymmetric(null);
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
