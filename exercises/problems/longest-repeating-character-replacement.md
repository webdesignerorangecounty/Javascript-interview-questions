# Longest Repeating Character Replacement

**Level:** Intermediate · **Topics:** Sliding Window, Strings

## Task

Longest substring after replacing at most `k` characters to make all equal. Implement `characterReplacement(s, k)` and export `{ characterReplacement }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
characterReplacement('AABABBA', 1);
```
Expected output:

```text
4
```

## Start

1. Open [starter code](../starter/longest-repeating-character-replacement.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-repeating-character-replacement starter` from the repository root.
4. Review the [sample solution](../solution/longest-repeating-character-replacement.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return characterReplacement('AABABBA', 1);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return characterReplacement('ABAB', 2);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return characterReplacement('A', 0);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
