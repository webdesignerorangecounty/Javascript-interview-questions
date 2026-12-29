# Count Vowel Strings in Range

**Level:** Beginner · **Topics:** Strings, Arrays

## Task

Count strings in `[left..right]` starting and ending with a vowel. Implement `vowelStrings(words, l, r)` and export `{ vowelStrings }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
vowelStrings(['are','amy','u'], 0, 2);
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/count-vowel-strings-in-range.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-vowel-strings-in-range starter` from the repository root.
4. Review the [sample solution](../solution/count-vowel-strings-in-range.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return vowelStrings(['are','amy','u'], 0, 2);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return vowelStrings(['hey','aeo','mu','ooo','artro'], 1, 4);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return vowelStrings(['a'], 0, 0);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
