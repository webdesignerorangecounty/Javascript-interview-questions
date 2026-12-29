# Convert Roman Numeral to Integer

**Level:** Beginner · **Topics:** Strings, Hashing

## Task

Parse Roman numeral string `I, V, X, L, C, D, M` into integer. Implement `romanToInt(s)` and export `{ romanToInt }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[romanToInt('III'), romanToInt('MCMXCIV')];
```
Expected output:

```text
[3,1994]
```

## Start

1. Open [starter code](../starter/convert-roman-numeral-to-integer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-roman-numeral-to-integer starter` from the repository root.
4. Review the [sample solution](../solution/convert-roman-numeral-to-integer.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [romanToInt('III'), romanToInt('MCMXCIV')];
  ```

  Expected: `[3,1994]`

- **Alternate test case**

  ```js
  return romanToInt('LVIII');
  ```

  Expected: `58`

- **Edge/boundary case**

  ```js
  return romanToInt('IV');
  ```

  Expected: `4`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
