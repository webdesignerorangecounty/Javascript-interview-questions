# Truncate Sentence To K Words

**Level:** Beginner · **Topics:** Strings

## Task

Keep only the first `k` space-separated words. Implement `truncateSentence(s, k)` and export `{ truncateSentence }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/truncate-sentence-to-k-words.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs truncate-sentence-to-k-words starter` from the repository root.
4. Review the [sample solution](../solution/truncate-sentence-to-k-words.cjs) and compare approaches.

## Solution explained

**English:** Split sentence into words and take first k, joining as one space-separated string.

## Example

```js
truncateSentence('Hello how are you Contestant', 4);
```

Expected output:

```text
"Hello how are you"
```

## Full sample solution

```js
function truncateSentence(s, k) {
  return s.split(' ').slice(0, k).join(' ');
}

module.exports = { truncateSentence };
```

## Fixture contract

- **Standard example case**

  ```js
  return truncateSentence('Hello how are you Contestant', 4);
  ```

  Expected: `"Hello how are you"`

- **Alternate test case**

  ```js
  return truncateSentence('What is the solution to this', 4);
  ```

  Expected: `"What is the solution"`

- **Edge/boundary case**

  ```js
  return truncateSentence('chopper', 1);
  ```

  Expected: `"chopper"`

**Hinglish:** Words split, slice(0,k) aur join. Sentence suffix discard; character-length truncation different hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
