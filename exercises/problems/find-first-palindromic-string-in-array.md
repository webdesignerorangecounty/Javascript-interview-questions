# Find First Palindromic String in Array

**Level:** Beginner · **Topics:** Strings, Two Pointers

## Task

Return the first string inside `words` that reads identically forwards and backwards. Implement `firstPalindrome(words)` and export `{ firstPalindrome }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
firstPalindrome(['abc','car','ada','racecar','cool']);
```
Expected output:

```text
"ada"
```

## Start

1. Open [starter code](../starter/find-first-palindromic-string-in-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-first-palindromic-string-in-array starter` from the repository root.
4. Review the [sample solution](../solution/find-first-palindromic-string-in-array.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return firstPalindrome(['abc','car','ada','racecar','cool']);
  ```

  Expected: `"ada"`

- **Alternate test case**

  ```js
  return firstPalindrome(['def','ghi']);
  ```

  Expected: `""`

- **Edge/boundary case**

  ```js
  return firstPalindrome(['racecar']);
  ```

  Expected: `"racecar"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
