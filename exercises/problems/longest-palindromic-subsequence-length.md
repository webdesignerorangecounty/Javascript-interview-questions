# Longest Palindromic Subsequence Length

**Level:** Intermediate · **Topics:** Dynamic Programming, Strings

## Task

Return length of longest subsequence of `s` that is a palindrome. Implement `longestPalindromeSubseq(s)` and export `{ longestPalindromeSubseq }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[longestPalindromeSubseq('bbbab'), longestPalindromeSubseq('cbbd')];
```
Expected output:

```text
[4,2]
```

## Start

1. Open [starter code](../starter/longest-palindromic-subsequence-length.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-palindromic-subsequence-length starter` from the repository root.
4. Review the [sample solution](../solution/longest-palindromic-subsequence-length.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [longestPalindromeSubseq('bbbab'), longestPalindromeSubseq('cbbd')];
  ```

  Expected: `[4,2]`

- **Alternate test case**

  ```js
  return longestPalindromeSubseq('a');
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return longestPalindromeSubseq('abcd');
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
