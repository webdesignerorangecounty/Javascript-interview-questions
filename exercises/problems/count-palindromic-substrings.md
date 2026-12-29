# Count Palindromic Substrings

**Level:** Intermediate · **Topics:** Strings, Dynamic Programming

## Task

Count how many substrings of `s` are palindromes. Implement `countSubstrings(s)` and export `{ countSubstrings }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-palindromic-substrings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-palindromic-substrings starter` from the repository root.
4. Review the [sample solution](../solution/count-palindromic-substrings.cjs) and compare approaches.

## Solution explained

**English:** Expand around all potential odd and even centers, counting each matching palindrome.

## Example

```js
countSubstrings('aaa');
```

Expected output:

```text
6
```

## Full sample solution

```js
function countSubstrings(s) {
  let cnt = 0;
  const exp = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      cnt++;
      l--;
      r++;
    }
  };
  for (let i = 0; i < s.length; i++) {
    exp(i, i);
    exp(i, i + 1);
  }
  return cnt;
}

module.exports = { countSubstrings };
```

## Fixture contract

- **Standard example case**

  ```js
  return countSubstrings('aaa');
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return countSubstrings('abc');
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return countSubstrings('');
  ```

  Expected: `0`

**Hinglish:** Har center pair se left/right expand; equality jitni baar continue, utne palindromic substrings count.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
