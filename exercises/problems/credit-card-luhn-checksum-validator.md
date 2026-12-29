# Credit Card Luhn Checksum Validator

**Level:** Intermediate · **Topics:** Math, Security

## Task

Validate numeric card string against the Luhn mod-10 checksum algorithm. Implement `isValidLuhn(num)` and export `{ isValidLuhn }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Example

```js
[isValidLuhn('79927398713'), isValidLuhn('79927398714')];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/credit-card-luhn-checksum-validator.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs credit-card-luhn-checksum-validator starter` from the repository root.
4. Review the [sample solution](../solution/credit-card-luhn-checksum-validator.cjs) and compare approaches.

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

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
