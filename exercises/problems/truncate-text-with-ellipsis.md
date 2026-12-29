# Truncate Text With Ellipsis

**Level:** Beginner · **Topics:** Strings

## Task

Implement `truncate(str, maxLen)` and export `{ truncate }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/truncate-text-with-ellipsis.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs truncate-text-with-ellipsis starter` from the repository root.
4. Review the [sample solution](../solution/truncate-text-with-ellipsis.cjs) and compare approaches.

## Solution explained

**English:** Return original short text or the specified leading characters followed by ellipsis.

## Example

```js
truncate('Mohit Decodes', 5);
```

Expected output:

```text
"Mohit..."
```

## Full sample solution

```js
function truncate(str, maxLen) {
  return str.length > maxLen ? str.slice(0, maxLen) + '...' : str;
}

module.exports = { truncate };
```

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

**Hinglish:** Length maxLen cross kare toh first maxLen characters + '...'; total returned length maxLen+3 ho sakti hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
