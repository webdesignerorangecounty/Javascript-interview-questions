# Convert Roman Numeral to Integer

**Level:** Beginner · **Topics:** Strings, Hashing

## Task

Parse Roman numeral string `I, V, X, L, C, D, M` into integer. Implement `romanToInt(s)` and export `{ romanToInt }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/convert-roman-numeral-to-integer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-roman-numeral-to-integer starter` from the repository root.
4. Review the [sample solution](../solution/convert-roman-numeral-to-integer.cjs) and compare approaches.

## Solution explained

**English:** Map Roman symbols to values; subtract a symbol when its successor is larger, otherwise add.

## Example

```js
[romanToInt('III'), romanToInt('MCMXCIV')];
```

Expected output:

```text
[3,1994]
```

## Full sample solution

```js
function romanToInt(s) {
  const m = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let tot = 0;
  for (let i = 0; i < s.length; i++)
    tot += m[s[i]] < (m[s[i + 1]] || 0) ? -m[s[i]] : m[s[i]];
  return tot;
}

module.exports = { romanToInt };
```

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

**Hinglish:** IV mein I smaller before V hai toh -1+5; general scan next value bada ho toh subtract, otherwise add.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
