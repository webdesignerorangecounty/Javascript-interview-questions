# Alphanumeric Palindrome Check

**Level:** Beginner · **Topics:** Strings

## Task

Implement `isPalindromeStr(str)` and export `{ isPalindromeStr }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/alphanumeric-palindrome-check.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs alphanumeric-palindrome-check starter` from the repository root.
4. Review the [sample solution](../solution/alphanumeric-palindrome-check.cjs) and compare approaches.

## Solution explained

**English:** Normalize to lowercase alphanumeric characters and compare from both ends.

## Example

```js
[isPalindromeStr('A man, a plan, a canal: Panama'), isPalindromeStr('hello')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isPalindromeStr(str) {
  const clean = String(str)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}

module.exports = { isPalindromeStr };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [
    isPalindromeStr('A man, a plan, a canal: Panama'),
    isPalindromeStr('hello'),
  ];
  ```

  Expected: `[true,false]`

- **Handles alternate/edge case**

  ```js
  return isPalindromeStr('');
  ```

  Expected: `true`

- **Handles minimal/empty case**

  ```js
  return isPalindromeStr('0P');
  ```

  Expected: `false`

**Hinglish:** Punctuation/spaces hatao aur case normalize karo. Left/right se chars match till center; dono match hon toh palindrome.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
