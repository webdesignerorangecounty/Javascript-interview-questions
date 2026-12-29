# Reverse Only Vowels of a String

**Level:** Beginner · **Topics:** Two Pointers, Strings

## Task

Reverse only vowels `a,e,i,o,u` (upper or lower) in string. Implement `reverseVowels(s)` and export `{ reverseVowels }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[reverseVowels('hello'), reverseVowels('leetcode')];
```
Expected output:

```text
["holle","leotcede"]
```

## Start

1. Open [starter code](../starter/reverse-only-vowels-of-a-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs reverse-only-vowels-of-a-string starter` from the repository root.
4. Review the [sample solution](../solution/reverse-only-vowels-of-a-string.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [reverseVowels('hello'), reverseVowels('leetcode')];
  ```

  Expected: `["holle","leotcede"]`

- **Alternate test case**

  ```js
  return reverseVowels('aA');
  ```

  Expected: `"Aa"`

- **Edge/boundary case**

  ```js
  return reverseVowels('bcdf');
  ```

  Expected: `"bcdf"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
