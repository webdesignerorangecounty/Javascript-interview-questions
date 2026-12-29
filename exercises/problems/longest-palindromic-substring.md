# Longest Palindromic Substring

**Level:** Intermediate · **Topics:** Strings, Two Pointers

## Task

Return the longest palindromic substring in `s`. Implement `longestPalindrome(s)` and export `{ longestPalindrome }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
longestPalindrome('babad');
```
Expected output:

```text
"bab"
```

## Start

1. Open [starter code](../starter/longest-palindromic-substring.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-palindromic-substring starter` from the repository root.
4. Review the [sample solution](../solution/longest-palindromic-substring.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return longestPalindrome('babad');
  ```

  Expected: `"bab"`

- **Alternate test case**

  ```js
  return longestPalindrome('cbbd');
  ```

  Expected: `"bb"`

- **Edge/boundary case**

  ```js
  return longestPalindrome('a');
  ```

  Expected: `"a"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
