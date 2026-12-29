# Count Vowels in String

**Level:** Beginner · **Topics:** Strings

## Task

Implement `countVowels(str)` and export `{ countVowels }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/count-vowels-in-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-vowels-in-string starter` from the repository root.
4. Review the [sample solution](../solution/count-vowels-in-string.cjs) and compare approaches.

## Solution explained

**English:** Match case-insensitive English vowel characters and return match count.

## Example

```js
countVowels('JavaScript');
```

Expected output:

```text
3
```

## Full sample solution

```js
function countVowels(str) {
  return (String(str).match(/[aeiou]/gi) || []).length;
}

module.exports = { countVowels };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return countVowels('JavaScript');
  ```

  Expected: `3`

- **Handles alternate/edge case**

  ```js
  return countVowels('rhythm');
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  return countVowels('AEIOU');
  ```

  Expected: `5`

**Hinglish:** Regex a,e,i,o,u uppercase-lowercase count karta hai; no matches toh zero.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
