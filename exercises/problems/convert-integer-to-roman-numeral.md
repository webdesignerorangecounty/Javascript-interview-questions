# Convert Integer to Roman Numeral

**Level:** Intermediate · **Topics:** Strings, Greedy

## Task

Convert positive integer (1..3999) into Roman numeral representation. Implement `intToRoman(num)` and export `{ intToRoman }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[intToRoman(3), intToRoman(1994)];
```
Expected output:

```text
["III","MCMXCIV"]
```

## Start

1. Open [starter code](../starter/convert-integer-to-roman-numeral.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-integer-to-roman-numeral starter` from the repository root.
4. Review the [sample solution](../solution/convert-integer-to-roman-numeral.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [intToRoman(3), intToRoman(1994)];
  ```

  Expected: `["III","MCMXCIV"]`

- **Alternate test case**

  ```js
  return intToRoman(58);
  ```

  Expected: `"LVIII"`

- **Edge/boundary case**

  ```js
  return intToRoman(9);
  ```

  Expected: `"IX"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
