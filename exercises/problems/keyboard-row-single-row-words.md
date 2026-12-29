# Keyboard Row Single-Row Words

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Return words typeable using letters of only one American keyboard row. Implement `findWordsRow(words)` and export `{ findWordsRow }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/keyboard-row-single-row-words.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs keyboard-row-single-row-words starter` from the repository root.
4. Review the [sample solution](../solution/keyboard-row-single-row-words.cjs) and compare approaches.

## Solution explained

**English:** Check each normalized word against keyboard row membership and include only single-row words.

## Example

```js
findWordsRow(['Hello', 'Alaska', 'Dad', 'Peace']);
```

Expected output:

```text
["Alaska","Dad"]
```

## Full sample solution

```js
function findWordsRow(words) {
  const rows = [new Set('qwertyuiop'), new Set('asdfghjkl'), new Set('zxcvbnm')];
  return words.filter((w) => {
    const ls = [...w.toLowerCase()];
    return rows.some((r) => ls.every((c) => r.has(c)));
  });
}

module.exports = { findWordsRow };
```

## Fixture contract

- **Standard example case**

  ```js
  return findWordsRow(['Hello', 'Alaska', 'Dad', 'Peace']);
  ```

  Expected: `["Alaska","Dad"]`

- **Alternate test case**

  ```js
  return findWordsRow(['omk']);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return findWordsRow(['adsdf', 'sfd']);
  ```

  Expected: `["adsdf","sfd"]`

**Hinglish:** QWERTY rows Sets; word ke saare lowercase letters same row mein hon toh original word retain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
