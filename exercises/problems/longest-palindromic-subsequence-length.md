# Longest Palindromic Subsequence Length

**Level:** Intermediate · **Topics:** Dynamic Programming, Strings

## Task

Return length of longest subsequence of `s` that is a palindrome. Implement `longestPalindromeSubseq(s)` and export `{ longestPalindromeSubseq }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/longest-palindromic-subsequence-length.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-palindromic-subsequence-length starter` from the repository root.
4. Review the [sample solution](../solution/longest-palindromic-subsequence-length.cjs) and compare approaches.

## Solution explained

**English:** Use interval DP: matching endpoints extend inside palindrome, otherwise drop one endpoint optimally.

## Example

```js
[longestPalindromeSubseq('bbbab'), longestPalindromeSubseq('cbbd')];
```

Expected output:

```text
[4,2]
```

## Full sample solution

```js
function longestPalindromeSubseq(s) {
  const n = s.length;
  let dp = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const ndp = new Array(n).fill(0);
    ndp[i] = 1;
    for (let j = i + 1; j < n; j++)
      ndp[j] = s[i] === s[j] ? 2 + dp[j - 1] : Math.max(dp[j], ndp[j - 1]);
    dp = ndp;
  }
  return dp[n - 1];
}

module.exports = { longestPalindromeSubseq };
```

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

**Hinglish:** s[l]===s[r] then 2+inner LPS; mismatch max LPS(l+1,r),LPS(l,r-1). Longest subsequence contiguous nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
