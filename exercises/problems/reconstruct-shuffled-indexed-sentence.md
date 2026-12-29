# Reconstruct Shuffled Indexed Sentence

**Level:** Beginner · **Topics:** Strings, Sorting

## Task

Reconstruct words ending with 1-based position index (e.g., `is2 sentence4 This1 a3`). Implement `sortSentence(s)` and export `{ sortSentence }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/reconstruct-shuffled-indexed-sentence.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reconstruct-shuffled-indexed-sentence starter` from the repository root.
4. Review the [sample solution](../solution/reconstruct-shuffled-indexed-sentence.cjs) and compare approaches.

## Solution explained

**English:** Sort tokens by their final single-digit position, strip each trailing digit, then join in sorted order.

## Example

```js
sortSentence('is2 sentence4 This1 a3');
```

Expected output:

```text
"This is a sentence"
```

## Full sample solution

```js
function sortSentence(s) {
  return s
    .split(' ')
    .sort((a, b) => a.slice(-1) - b.slice(-1))
    .map((w) => w.slice(0, -1))
    .join(' ');
}

module.exports = { sortSentence };
```

## Fixture contract

- **Standard example case**

  ```js
  return sortSentence('is2 sentence4 This1 a3');
  ```

  Expected: `"This is a sentence"`

- **Alternate test case**

  ```js
  return sortSentence('Myself2 Me1 I4 and3');
  ```

  Expected: `"Me Myself and I"`

- **Edge/boundary case**

  ```js
  return sortSentence('One1');
  ```

  Expected: `"One"`

**Hinglish:** Each word ka last digit index compare karke sort; suffix hatao aur join. Single-digit positions ka contract hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
