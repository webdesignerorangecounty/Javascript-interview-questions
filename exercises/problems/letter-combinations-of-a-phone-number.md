# Letter Combinations of a Phone Number

**Level:** Intermediate · **Topics:** Backtracking, Strings

## Task

Return all letter combinations represented by keypad digits `2..9`. Implement `letterCombinations(digits)` and export `{ letterCombinations }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
letterCombinations('23');
```
Expected output:

```text
["ad","ae","af","bd","be","bf","cd","ce","cf"]
```

## Start

1. Open [starter code](../starter/letter-combinations-of-a-phone-number.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs letter-combinations-of-a-phone-number starter` from the repository root.
4. Review the [sample solution](../solution/letter-combinations-of-a-phone-number.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return letterCombinations('23');
  ```

  Expected: `["ad","ae","af","bd","be","bf","cd","ce","cf"]`

- **Alternate test case**

  ```js
  return letterCombinations('');
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return letterCombinations('2');
  ```

  Expected: `["a","b","c"]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
