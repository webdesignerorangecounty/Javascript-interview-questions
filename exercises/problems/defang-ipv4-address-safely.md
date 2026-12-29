# Defang IPv4 Address Safely

**Level:** Beginner · **Topics:** Strings

## Task

Replace every `.` in IPv4 string with `[.]`. Implement `defangIPaddr(ip)` and export `{ defangIPaddr }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/defang-ipv4-address-safely.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs defang-ipv4-address-safely starter` from the repository root.
4. Review the [sample solution](../solution/defang-ipv4-address-safely.cjs) and compare approaches.

## Solution explained

**English:** Replace every dot in IPv4 text with bracketed dot.

## Example

```js
defangIPaddr('1.1.1.1');
```

Expected output:

```text
"1[.]1[.]1[.]1"
```

## Full sample solution

```js
function defangIPaddr(ip) {
  return ip.split('.').join('[.]');
}

module.exports = { defangIPaddr };
```

## Fixture contract

- **Standard example case**

  ```js
  return defangIPaddr('1.1.1.1');
  ```

  Expected: `"1[.]1[.]1[.]1"`

- **Alternate test case**

  ```js
  return defangIPaddr('255.100.50.0');
  ```

  Expected: `"255[.]100[.]50[.]0"`

- **Edge/boundary case**

  ```js
  return defangIPaddr('0.0.0.0');
  ```

  Expected: `"0[.]0[.]0[.]0"`

**Hinglish:** String '.' ko '[.]' replace; ye defanged display hai, address validity validate nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
