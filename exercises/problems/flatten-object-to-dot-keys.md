# Flatten Object to Dot Keys

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Convert nested object into flat key-value pairs using dot notation. Implement `flattenObject(obj, prefix = '')` and export `{ flattenObject }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
flattenObject({a:{b:{c:1}}, d:2});
```
Expected output:

```text
{"a.b.c":1,"d":2}
```

## Start

1. Open [starter code](../starter/flatten-object-to-dot-keys.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs flatten-object-to-dot-keys starter` from the repository root.
4. Review the [sample solution](../solution/flatten-object-to-dot-keys.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return flattenObject({a:{b:{c:1}}, d:2});
  ```

  Expected: `{"a.b.c":1,"d":2}`

- **Handles alternate/edge case**

  ```js
  return flattenObject({x:[1,2]});
  ```

  Expected: `{"x":[1,2]}`

- **Handles minimal/empty case**

  ```js
  return flattenObject({});
  ```

  Expected: `{}`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
