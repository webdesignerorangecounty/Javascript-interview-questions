# Replace Target Value Deeply in JSON Tree

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `replaceDeep(node, fromVal, toVal)` and export `{ replaceDeep }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
replaceDeep({a:'OLD', b:[1,'OLD']}, 'OLD', 'NEW');
```
Expected output:

```text
{"a":"NEW","b":[1,"NEW"]}
```

## Start

1. Open [starter code](../starter/replace-target-value-deeply-in-json-tree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs replace-target-value-deeply-in-json-tree starter` from the repository root.
4. Review the [sample solution](../solution/replace-target-value-deeply-in-json-tree.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return replaceDeep({a:'OLD', b:[1,'OLD']}, 'OLD', 'NEW');
  ```

  Expected: `{"a":"NEW","b":[1,"NEW"]}`

- **Handles alternate/edge case**

  ```js
  return replaceDeep(5, 5, 9);
  ```

  Expected: `9`

- **Handles minimal/empty case**

  ```js
  return replaceDeep(null, 1, 2);
  ```

  Expected: `null`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
