# Find Longest Word in Sentence

**Level:** Beginner · **Topics:** Strings

## Task

Implement `longestWord(str)` and export `{ longestWord }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
longestWord('Master React and TypeScript quickly!');
```
Expected output:

```text
"TypeScript"
```

## Start

1. Open [starter code](../starter/find-longest-word-in-sentence.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-longest-word-in-sentence starter` from the repository root.
4. Review the [sample solution](../solution/find-longest-word-in-sentence.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return longestWord('Master React and TypeScript quickly!');
  ```

  Expected: `"TypeScript"`

- **Handles alternate/edge case**

  ```js
  return longestWord('');
  ```

  Expected: `""`

- **Handles minimal/empty case**

  ```js
  return longestWord('go js');
  ```

  Expected: `"go"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
