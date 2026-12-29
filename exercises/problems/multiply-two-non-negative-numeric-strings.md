# Multiply Two Non-Negative Numeric Strings

**Level:** Intermediate · **Topics:** Strings, Math

## Task

Multiply two arbitrary-length decimal digit strings accurately. Implement `multiplyStrings(a, b)` and export `{ multiplyStrings }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/multiply-two-non-negative-numeric-strings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs multiply-two-non-negative-numeric-strings starter` from the repository root.
4. Review the [sample solution](../solution/multiply-two-non-negative-numeric-strings.cjs) and compare approaches.

## Solution explained

**English:** Multiply individual digit pairs into positional result array and propagate carries, removing leading zeros.

## Example

```js
[multiplyStrings('2', '3'), multiplyStrings('123', '456')];
```

Expected output:

```text
["6","56088"]
```

## Full sample solution

```js
function multiplyStrings(a, b) {
  if (a === '0' || b === '0') return '0';
  const res = new Array(a.length + b.length).fill(0);
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--) {
      const p = +a[i] * +b[j] + res[i + j + 1];
      res[i + j + 1] = p % 10;
      res[i + j] += Math.floor(p / 10);
    }
  while (res[0] === 0) res.shift();
  return res.join('');
}

module.exports = { multiplyStrings };
```

## Fixture contract

- **Standard example case**

  ```js
  return [multiplyStrings('2', '3'), multiplyStrings('123', '456')];
  ```

  Expected: `["6","56088"]`

- **Alternate test case**

  ```js
  return multiplyStrings('0', '999');
  ```

  Expected: `"0"`

- **Edge/boundary case**

  ```js
  return multiplyStrings('99', '99');
  ```

  Expected: `"9801"`

**Hinglish:** Long multiplication har digit pair contribution positions i+j ke aas-paas add. Carry normalize aur zero formatting.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
