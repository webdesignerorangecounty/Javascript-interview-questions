# Validate 10-Digit Indian Mobile Number

**Level:** Beginner · **Topics:** Strings, Regex

## Task

Implement `isValidIndianMobile(phone)` and export `{ isValidIndianMobile }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/validate-10-digit-indian-mobile-number.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs validate-10-digit-indian-mobile-number starter` from the repository root.
4. Review the [sample solution](../solution/validate-10-digit-indian-mobile-number.cjs) and compare approaches.

## Solution explained

**English:** Strip non-digits and accepted prefix, then test ten digits beginning 6–9; format validation only.

## Example

```js
[isValidIndianMobile('+91 98765 43210'), isValidIndianMobile('1234567890')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isValidIndianMobile(phone) {
  const digits = String(phone)
    .replace(/[^\d]/g, '')
    .replace(/^91(?=[6-9]\d{9}$)/, '')
    .replace(/^0(?=[6-9]\d{9}$)/, '');
  return /^[6-9]\d{9}$/.test(digits);
}

module.exports = { isValidIndianMobile };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [
    isValidIndianMobile('+91 98765 43210'),
    isValidIndianMobile('1234567890'),
  ];
  ```

  Expected: `[true,false]`

- **Handles alternate/edge case**

  ```js
  return isValidIndianMobile('9999988888');
  ```

  Expected: `true`

- **Handles minimal/empty case**

  ```js
  return isValidIndianMobile('999');
  ```

  Expected: `false`

**Hinglish:** Phone text normalize karke 91/0 prefix eligible case remove. Ten-digit pattern check; actual ownership/delivery verification nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
