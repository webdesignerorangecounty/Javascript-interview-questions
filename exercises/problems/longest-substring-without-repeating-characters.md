# Longest Substring Without Repeating Characters

**Level:** Intermediate · **Topics:** Sliding Window, Strings

## Task

Find length of longest substring without duplicate characters. Implement `lengthOfLongestSubstring(s)` and export `{ lengthOfLongestSubstring }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/longest-substring-without-repeating-characters.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-substring-without-repeating-characters starter` from the repository root.
4. Review the [sample solution](../solution/longest-substring-without-repeating-characters.cjs) and compare approaches.

## Solution explained

**English:** Use a sliding window and last-seen indices to move its start past repeated characters.

## Example

```js
lengthOfLongestSubstring('abcabcbb');
```

Expected output:

```text
3
```

## Full sample solution

```js
function lengthOfLongestSubstring(s) {
  const seen = new Map();
  let l = 0,
    best = 0;
  for (let r = 0; r < s.length; r++) {
    if (seen.has(s[r]) && seen.get(s[r]) >= l) l = seen.get(s[r]) + 1;
    seen.set(s[r], r);
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { lengthOfLongestSubstring };
```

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

**Hinglish:** Duplicate character mile toh left pointer last occurrence ke aage. Har valid window ki length ka maximum track karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
