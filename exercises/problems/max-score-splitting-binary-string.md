# Max Score Splitting Binary String

**Level:** Beginner · **Topics:** Strings, Prefix Sum

## Task

Split `0`/`1` string into two non-empty halves maximizing zerosLeft + onesRight. Implement `maxScoreSplit(s)` and export `{ maxScoreSplit }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[maxScoreSplit('011101'), maxScoreSplit('00111')];
```
Expected output:

```text
[5,5]
```

## Start

1. Open [starter code](../starter/max-score-splitting-binary-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-score-splitting-binary-string starter` from the repository root.
4. Review the [sample solution](../solution/max-score-splitting-binary-string.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [maxScoreSplit('011101'), maxScoreSplit('00111')];
  ```

  Expected: `[5,5]`

- **Alternate test case**

  ```js
  return maxScoreSplit('1111');
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return maxScoreSplit('00');
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
