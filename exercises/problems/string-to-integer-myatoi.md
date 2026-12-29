# String to Integer (myAtoi)

**Level:** Intermediate · **Topics:** Strings

## Task

Parse leading whitespace, optional sign, digits, and clamp to 32-bit signed range. Implement `myAtoi(s)` and export `{ myAtoi }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[myAtoi('   -42'), myAtoi('4193 with words'), myAtoi('words 987')];
```
Expected output:

```text
[-42,4193,0]
```

## Start

1. Open [starter code](../starter/string-to-integer-myatoi.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs string-to-integer-myatoi starter` from the repository root.
4. Review the [sample solution](../solution/string-to-integer-myatoi.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [myAtoi('   -42'), myAtoi('4193 with words'), myAtoi('words 987')];
  ```

  Expected: `[-42,4193,0]`

- **Alternate test case**

  ```js
  return myAtoi('-91283472332');
  ```

  Expected: `-2147483648`

- **Edge/boundary case**

  ```js
  return myAtoi('');
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
