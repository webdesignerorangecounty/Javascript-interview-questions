# Truncate Text With Ellipsis

**Level:** Beginner · **Topics:** Strings

## Task

Implement `truncate(str, maxLen)` and export `{ truncate }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
truncate('Mohit Decodes', 5);
```
Expected output:

```text
"Mohit..."
```

## Start

1. Open [starter code](../starter/truncate-text-with-ellipsis.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs truncate-text-with-ellipsis starter` from the repository root.
4. Review the [sample solution](../solution/truncate-text-with-ellipsis.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return truncate('Mohit Decodes', 5);
  ```

  Expected: `"Mohit..."`

- **Handles alternate/edge case**

  ```js
  return truncate('Hi', 5);
  ```

  Expected: `"Hi"`

- **Handles minimal/empty case**

  ```js
  return truncate('abc', 3);
  ```

  Expected: `"abc"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
