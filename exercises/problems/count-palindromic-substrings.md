# Count Palindromic Substrings

**Level:** Intermediate · **Topics:** Strings, Dynamic Programming

## Task

Count how many substrings of `s` are palindromes. Implement `countSubstrings(s)` and export `{ countSubstrings }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
countSubstrings('aaa');
```
Expected output:

```text
6
```

## Start

1. Open [starter code](../starter/count-palindromic-substrings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-palindromic-substrings starter` from the repository root.
4. Review the [sample solution](../solution/count-palindromic-substrings.cjs) and compare approaches.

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

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
