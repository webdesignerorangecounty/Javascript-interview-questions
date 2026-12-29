# Longest Palindromic Substring

**Level:** Intermediate · **Topics:** Strings, Two Pointers

## Task

Return the longest palindromic substring in `s`. Implement `longestPalindrome(s)` and export `{ longestPalindrome }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/longest-palindromic-substring.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-palindromic-substring starter` from the repository root.
4. Review the [sample solution](../solution/longest-palindromic-substring.cjs) and compare approaches.

## Solution explained

**English:** Expand around every odd and even center; retain the longest valid slice.

## Example

```js
longestPalindrome('babad');
```

Expected output:

```text
"bab"
```

## Full sample solution

```js
function longestPalindrome(s) {
  let start = 0,
    len = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      if (r - l + 1 > len) {
        start = l;
        len = r - l + 1;
      }
      l--;
      r++;
    }
  };
  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return s.slice(start, start + len);
}

module.exports = { longestPalindrome };
```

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

**Hinglish:** Har index se odd center aur adjacent pair even center expand karo while chars equal. Max length/start track karke substring return.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
