# Letter Combinations of a Phone Number

**Level:** Intermediate · **Topics:** Backtracking, Strings

## Task

Return all letter combinations represented by keypad digits `2..9`. Implement `letterCombinations(digits)` and export `{ letterCombinations }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/letter-combinations-of-a-phone-number.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs letter-combinations-of-a-phone-number starter` from the repository root.
4. Review the [sample solution](../solution/letter-combinations-of-a-phone-number.cjs) and compare approaches.

## Solution explained

**English:** Backtrack by choosing each keypad letter for each digit, collecting completed combinations.

## Example

```js
letterCombinations('23');
```

Expected output:

```text
["ad","ae","af","bd","be","bf","cd","ce","cf"]
```

## Full sample solution

```js
function letterCombinations(digits) {
  if (!digits) return [];
  const map = {
    2: 'abc',
    3: 'def',
    4: 'ghi',
    5: 'jkl',
    6: 'mno',
    7: 'pqrs',
    8: 'tuv',
    9: 'wxyz',
  };
  let out = [''];
  for (const d of digits) {
    const next = [];
    for (const p of out) for (const c of map[d]) next.push(p + c);
    out = next;
  }
  return out;
}

module.exports = { letterCombinations };
```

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

**Hinglish:** Digit->letters mapping. Har position available char choose, next recurse; all digits processed par string save.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
