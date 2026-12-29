# Convert Integer to Roman Numeral

**Level:** Intermediate · **Topics:** Strings, Greedy

## Task

Convert positive integer (1..3999) into Roman numeral representation. Implement `intToRoman(num)` and export `{ intToRoman }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/convert-integer-to-roman-numeral.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-integer-to-roman-numeral starter` from the repository root.
4. Review the [sample solution](../solution/convert-integer-to-roman-numeral.cjs) and compare approaches.

## Solution explained

**English:** Greedily emit descending Roman denominations including subtractive pairs.

## Example

```js
[intToRoman(3), intToRoman(1994)];
```

Expected output:

```text
["III","MCMXCIV"]
```

## Full sample solution

```js
function intToRoman(num) {
  const pairs = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I'],
  ];
  let out = '';
  for (const [v, sym] of pairs)
    while (num >= v) {
      out += sym;
      num -= v;
    }
  return out;
}

module.exports = { intToRoman };
```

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

**Hinglish:** Largest possible Roman unit repeatedly append aur remainder subtract; 900 CM jaise special pairs list mein included.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
