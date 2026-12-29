# Deep Equal Comparison

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Compare two values deeply including arrays and nested objects. Implement `deepEqual(a, b)` and export `{ deepEqual }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
deepEqual({a:1,b:[2,3]}, {b:[2,3],a:1});
```
Expected output:

```text
true
```

## Start

1. Open [starter code](../starter/deep-equal-comparison.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs deep-equal-comparison starter` from the repository root.
4. Review the [sample solution](../solution/deep-equal-comparison.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return deepEqual({a:1,b:[2,3]}, {b:[2,3],a:1});
  ```

  Expected: `true`

- **Handles alternate/edge case**

  ```js
  return deepEqual({a:1,b:2}, {a:1,b:3});
  ```

  Expected: `false`

- **Handles minimal/empty case**

  ```js
  return deepEqual([1,2], {0:1,1:2});
  ```

  Expected: `false`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
