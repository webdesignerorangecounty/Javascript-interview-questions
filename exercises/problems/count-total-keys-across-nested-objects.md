# Count Total Keys Across Nested Objects

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `countAllKeys(obj)` and export `{ countAllKeys }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
countAllKeys({a:1, b:{c:2, d:{e:3}}});
```
Expected output:

```text
5
```

## Start

1. Open [starter code](../starter/count-total-keys-across-nested-objects.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-total-keys-across-nested-objects starter` from the repository root.
4. Review the [sample solution](../solution/count-total-keys-across-nested-objects.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return countAllKeys({a:1, b:{c:2, d:{e:3}}});
  ```

  Expected: `5`

- **Handles alternate/edge case**

  ```js
  return countAllKeys({});
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  return countAllKeys(null);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
