# Assign Cookies Maximize Content Children

**Level:** Beginner · **Topics:** Greedy, Sorting

## Task

Maximize children satisfied when cookie `s[j] >= g[i]`. Implement `findContentChildren(g, s)` and export `{ findContentChildren }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findContentChildren([1,2,3], [1,1]);
```
Expected output:

```text
1
```

## Start

1. Open [starter code](../starter/assign-cookies-maximize-content-children.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs assign-cookies-maximize-content-children starter` from the repository root.
4. Review the [sample solution](../solution/assign-cookies-maximize-content-children.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findContentChildren([1,2,3], [1,1]);
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return findContentChildren([1,2], [1,2,3]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return findContentChildren([], [1]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
