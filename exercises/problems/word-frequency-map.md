# Word Frequency Map

**Level:** Beginner · **Topics:** Strings, Objects

## Task

Implement `wordFrequency(str)` and export `{ wordFrequency }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/word-frequency-map.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs word-frequency-map starter` from the repository root.
4. Review the [sample solution](../solution/word-frequency-map.cjs) and compare approaches.

## Solution explained

**English:** Lowercase text, tokenize alphanumeric words, and count occurrences by word.

## Example

```js
wordFrequency('JS is fun, js is fast');
```

Expected output:

```text
{"js":2,"is":2,"fun":1,"fast":1}
```

## Full sample solution

```js
function wordFrequency(str) {
  const out = {};
  for (const w of String(str)
    .toLowerCase()
    .match(/[a-z0-9]+/g) || [])
    out[w] = (out[w] || 0) + 1;
  return out;
}

module.exports = { wordFrequency };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return wordFrequency('JS is fun, js is fast');
  ```

  Expected: `{"js":2,"is":2,"fun":1,"fast":1}`

- **Handles alternate/edge case**

  ```js
  return wordFrequency('');
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return wordFrequency('One');
  ```

  Expected: `{"one":1}`

**Hinglish:** Text lowercase aur regex words extract; frequency dictionary each word +1. Punctuation separate hota hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
