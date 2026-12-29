# Longest Substring Without Repeating Characters

**Level:** Intermediate · **Topics:** Sliding Window, Strings

## Task

Find length of longest substring without duplicate characters. Implement `lengthOfLongestSubstring(s)` and export `{ lengthOfLongestSubstring }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
lengthOfLongestSubstring('abcabcbb');
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/longest-substring-without-repeating-characters.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-substring-without-repeating-characters starter` from the repository root.
4. Review the [sample solution](../solution/longest-substring-without-repeating-characters.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return lengthOfLongestSubstring('abcabcbb');
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return lengthOfLongestSubstring('bbbbb');
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return lengthOfLongestSubstring('');
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
