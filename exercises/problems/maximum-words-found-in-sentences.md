# Maximum Words Found in Sentences

**Level:** Beginner · **Topics:** Strings, Arrays

## Task

Return max number of space-separated words in any single sentence. Implement `mostWordsFound(sentences)` and export `{ mostWordsFound }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-words-found-in-sentences.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-words-found-in-sentences starter` from the repository root.
4. Review the [sample solution](../solution/maximum-words-found-in-sentences.cjs) and compare approaches.

## Solution explained

**English:** Split each sentence into words and retain maximum count.

## Example

```js
mostWordsFound([
  'alice and bob love leetcode',
  'i think so too',
  'this is great thanks very much',
]);
```

Expected output:

```text
6
```

## Full sample solution

```js
function mostWordsFound(sentences) {
  return Math.max(0, ...sentences.map((s) => s.trim().split(/\s+/).length));
}

module.exports = { mostWordsFound };
```

## Fixture contract

- **Standard example case**

  ```js
  return mostWordsFound([
    'alice and bob love leetcode',
    'i think so too',
    'this is great thanks very much',
  ]);
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return mostWordsFound(['please wait', 'continue to fight']);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return mostWordsFound(['one']);
  ```

  Expected: `1`

**Hinglish:** Har sentence ka word count calculate, largest compare. Input whitespace contract matter karta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
