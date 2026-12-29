# Binary Tree Right Side View

**Level:** Intermediate · **Topics:** Trees, BFS

## Task

Return values visible from the right side top-to-bottom. Implement `rightSideView(root)` and export `{ rightSideView }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty and boundary inputs cleanly

## Example

```js
rightSideView({val:1,left:{val:2,right:{val:5}},right:{val:3,right:{val:4}}});
```
Expected output:

```text
[1,3,4]
```

## Start

1. Open [starter code](../starter/binary-tree-right-side-view.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs binary-tree-right-side-view starter` from the repository root.
4. Review the [sample solution](../solution/binary-tree-right-side-view.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return rightSideView({val:1,left:{val:2,right:{val:5}},right:{val:3,right:{val:4}}});
  ```

  Expected: `[1,3,4]`

- **Alternate test case**

  ```js
  return rightSideView(null);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return rightSideView({val:1,left:{val:2}});
  ```

  Expected: `[1,2]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
