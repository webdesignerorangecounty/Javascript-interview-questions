# Decode `3[a2[c]]` Nested String

**Level:** Intermediate · **Topics:** Stacks, Strings

## Task

Decode nested `k[encoded_string]` format strings. Implement `decodeString(s)` and export `{ decodeString }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
decodeString('3[a2[c]]');
```
Expected output:

```text
"accaccacc"
```

## Start

1. Open [starter code](../starter/decode-3-a2-c-nested-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs decode-3-a2-c-nested-string starter` from the repository root.
4. Review the [sample solution](../solution/decode-3-a2-c-nested-string.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return decodeString('3[a2[c]]');
  ```

  Expected: `"accaccacc"`

- **Alternate test case**

  ```js
  return decodeString('2[abc]3[cd]ef');
  ```

  Expected: `"abcabccdcdcdef"`

- **Edge/boundary case**

  ```js
  return decodeString('abc');
  ```

  Expected: `"abc"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
