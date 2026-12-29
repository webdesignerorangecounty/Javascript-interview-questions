# Keyboard Row Single-Row Words

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Return words typeable using letters of only one American keyboard row. Implement `findWordsRow(words)` and export `{ findWordsRow }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
findWordsRow(['Hello','Alaska','Dad','Peace']);
```
Expected output:

```text
["Alaska","Dad"]
```

## Start

1. Open [starter code](../starter/keyboard-row-single-row-words.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs keyboard-row-single-row-words starter` from the repository root.
4. Review the [sample solution](../solution/keyboard-row-single-row-words.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return findWordsRow(['Hello','Alaska','Dad','Peace']);
  ```

  Expected: `["Alaska","Dad"]`

- **Alternate test case**

  ```js
  return findWordsRow(['omk']);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return findWordsRow(['adsdf','sfd']);
  ```

  Expected: `["adsdf","sfd"]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
