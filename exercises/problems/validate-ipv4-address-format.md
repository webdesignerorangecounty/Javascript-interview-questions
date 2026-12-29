# Validate IPv4 Address Format

**Level:** Intermediate · **Topics:** Strings, Validation

## Task

Verify IPv4 string has 4 decimal octets `0..255` with no leading zeroes. Implement `isValidIPv4(ip)` and export `{ isValidIPv4 }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/validate-ipv4-address-format.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs validate-ipv4-address-format starter` from the repository root.
4. Review the [sample solution](../solution/validate-ipv4-address-format.cjs) and compare approaches.

## Solution explained

**English:** Require four decimal parts, reject leading zeros except zero, and validate 0–255 range.

## Example

```js
[isValidIPv4('192.168.1.1'), isValidIPv4('256.1.1.1'), isValidIPv4('01.2.3.4')];
```

Expected output:

```text
[true,false,false]
```

## Full sample solution

```js
function isValidIPv4(ip) {
  const parts = String(ip).split('.');
  if (parts.length !== 4) return false;
  return parts.every((p) => /^(0|[1-9]\d*)$/.test(p) && Number(p) <= 255);
}

module.exports = { isValidIPv4 };
```

## Fixture contract

- **Handles standard input**

  ```js
  return [
    isValidIPv4('192.168.1.1'),
    isValidIPv4('256.1.1.1'),
    isValidIPv4('01.2.3.4'),
  ];
  ```

  Expected: `[true,false,false]`

- **Handles alternate/edge case**

  ```js
  return isValidIPv4('0.0.0.0');
  ```

  Expected: `true`

- **Handles boundary case**

  ```js
  return isValidIPv4('1.2.3');
  ```

  Expected: `false`

**Hinglish:** IPv4 dot split exactly 4; digit syntax no extra leading zeros, each <=255. Network ownership validation nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
