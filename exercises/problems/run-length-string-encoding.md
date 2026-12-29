# Run-Length String Encoding

**Level:** Intermediate · **Topics:** Strings

## Task

Implement `rleEncode(str)` and export `{ rleEncode }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
rleEncode('aaabbc');
```
Expected output:

```text
"a3b2c1"
```

## Start

1. Open [starter code](../starter/run-length-string-encoding.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs run-length-string-encoding starter` from the repository root.
4. Review the [sample solution](../solution/run-length-string-encoding.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return rleEncode('aaabbc');
  ```

  Expected: `"a3b2c1"`

- **Handles alternate/edge case**

  ```js
  return rleEncode('');
  ```

  Expected: `""`

- **Handles minimal/empty case**

  ```js
  return rleEncode('x');
  ```

  Expected: `"x1"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
