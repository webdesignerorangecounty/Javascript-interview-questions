# Truncate Sentence To K Words

**Level:** Beginner · **Topics:** Strings

## Task

Keep only the first `k` space-separated words. Implement `truncateSentence(s, k)` and export `{ truncateSentence }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
truncateSentence('Hello how are you Contestant', 4);
```
Expected output:

```text
"Hello how are you"
```

## Start

1. Open [starter code](../starter/truncate-sentence-to-k-words.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs truncate-sentence-to-k-words starter` from the repository root.
4. Review the [sample solution](../solution/truncate-sentence-to-k-words.cjs) and compare approaches.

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

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
