# Decode Ways String Counter

**Level:** Intermediate · **Topics:** Dynamic Programming, Strings

## Task

Count ways to decode numeric string where `'1'->A .. '26'->Z`. Implement `numDecodings(s)` and export `{ numDecodings }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
numDecodings('226');
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/decode-ways-string-counter.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs decode-ways-string-counter starter` from the repository root.
4. Review the [sample solution](../solution/decode-ways-string-counter.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return numDecodings('226');
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return numDecodings('06');
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return numDecodings('12');
  ```

  Expected: `2`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
