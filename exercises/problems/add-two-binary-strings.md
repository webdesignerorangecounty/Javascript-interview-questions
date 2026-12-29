# Add Two Binary Strings

**Level:** Intermediate · **Topics:** Strings, Math

## Task

Implement `addBinary(a, b)` and export `{ addBinary }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
addBinary('1010', '1011');
```
Expected output:

```text
"10101"
```

## Start

1. Open [starter code](../starter/add-two-binary-strings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs add-two-binary-strings starter` from the repository root.
4. Review the [sample solution](../solution/add-two-binary-strings.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return addBinary('1010', '1011');
  ```

  Expected: `"10101"`

- **Handles alternate/edge case**

  ```js
  return addBinary('0', '0');
  ```

  Expected: `"0"`

- **Handles minimal/empty case**

  ```js
  return addBinary('11', '1');
  ```

  Expected: `"100"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
