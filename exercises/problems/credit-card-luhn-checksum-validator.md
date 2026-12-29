# Credit Card Luhn Checksum Validator

**Level:** Intermediate · **Topics:** Math, Security

## Task

Validate numeric card string against the Luhn mod-10 checksum algorithm. Implement `isValidLuhn(num)` and export `{ isValidLuhn }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/credit-card-luhn-checksum-validator.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs credit-card-luhn-checksum-validator starter` from the repository root.
4. Review the [sample solution](../solution/credit-card-luhn-checksum-validator.cjs) and compare approaches.

## Solution explained

**English:** Apply Luhn alternating doubling from the right, subtract nine from doubled digits over nine, test sum modulo ten.

## Example

```js
[isValidLuhn('79927398713'), isValidLuhn('79927398714')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isValidLuhn(num) {
  const s = String(num).replace(/\D/g, '');
  if (s.length < 2) return false;
  let sum = 0,
    dbl = false;
  for (let i = s.length - 1; i >= 0; i--) {
    let d = +s[i];
    if (dbl) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}

module.exports = { isValidLuhn };
```

## Fixture contract

- **Handles standard input**

  ```js
  return [isValidLuhn('79927398713'), isValidLuhn('79927398714')];
  ```

  Expected: `[true,false]`

- **Handles alternate/edge case**

  ```js
  return isValidLuhn('1');
  ```

  Expected: `false`

- **Handles boundary case**

  ```js
  return isValidLuhn('0000');
  ```

  Expected: `true`

**Hinglish:** Rightmost se alternate digits double, >9 toh -9. Sum divisible by 10 checksum passes, actual card validity/payment nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
