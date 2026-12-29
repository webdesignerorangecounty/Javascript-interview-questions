# Check If Sentence Is Pangram

**Level:** Beginner · **Topics:** Strings, Hashing

## Task

Return true if string contains every English letter `a..z` at least once. Implement `checkIfPangram(s)` and export `{ checkIfPangram }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-if-sentence-is-pangram.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-if-sentence-is-pangram starter` from the repository root.
4. Review the [sample solution](../solution/check-if-sentence-is-pangram.cjs) and compare approaches.

## Solution explained

**English:** Collect lowercase English alphabet characters and test whether all 26 occur.

## Example

```js
checkIfPangram('thequickbrownfoxjumpsoverthelazydog');
```

Expected output:

```text
true
```

## Full sample solution

```js
function checkIfPangram(s) {
  return new Set(s.toLowerCase().replace(/[^a-z]/g, '')).size === 26;
}

module.exports = { checkIfPangram };
```

## Fixture contract

- **Standard example case**

  ```js
  return checkIfPangram('thequickbrownfoxjumpsoverthelazydog');
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return checkIfPangram('mohitdecodes');
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return checkIfPangram('');
  ```

  Expected: `false`

**Hinglish:** Sentence lowercase karke letters Set mein. Unique 26 a-z hon toh pangram, punctuation irrelevant.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
