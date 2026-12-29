# Valid Palindrome After At Most 1 Deletion

**Level:** Beginner · **Topics:** Two Pointers, Strings

## Task

Check if `s` can become palindrome by deleting at most one character. Implement `validPalindromeII(s)` and export `{ validPalindromeII }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/valid-palindrome-after-at-most-1-deletion.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs valid-palindrome-after-at-most-1-deletion starter` from the repository root.
4. Review the [sample solution](../solution/valid-palindrome-after-at-most-1-deletion.cjs) and compare approaches.

## Solution explained

**English:** Scan inward and at first mismatch test whether skipping either offending character leaves a palindrome.

## Example

```js
[validPalindromeII('abca'), validPalindromeII('abc')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function validPalindromeII(s) {
  const chk = (l, r) => {
    while (l < r) if (s[l++] !== s[r--]) return false;
    return true;
  };
  let l = 0,
    r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) return chk(l + 1, r) || chk(l, r - 1);
    l++;
    r--;
  }
  return true;
}

module.exports = { validPalindromeII };
```

## Fixture contract

- **Standard example case**

  ```js
  return [validPalindromeII('abca'), validPalindromeII('abc')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return validPalindromeII('aba');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return validPalindromeII('deeee');
  ```

  Expected: `true`

**Hinglish:** Two pointers match. Ek mismatch par left+1 ya right-1 substring palindrome check; at most one deletion.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
