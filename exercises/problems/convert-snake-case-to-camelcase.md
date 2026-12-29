# Convert snake_case to camelCase

**Level:** Beginner · **Topics:** Strings

## Task

Convert a snake_case identifier into camelCase. Implement `toCamelCase(str)` and export `{ toCamelCase }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
toCamelCase('user_first_name');
```
Expected output:

```text
"userFirstName"
```

## Start

1. Open [starter code](../starter/convert-snake-case-to-camelcase.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-snake-case-to-camelcase starter` from the repository root.
4. Review the [sample solution](../solution/convert-snake-case-to-camelcase.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return toCamelCase('user_first_name');
  ```

  Expected: `"userFirstName"`

- **Handles alternate/edge case**

  ```js
  return toCamelCase('max_retry_2');
  ```

  Expected: `"maxRetry2"`

- **Handles minimal/empty case**

  ```js
  return toCamelCase('hello');
  ```

  Expected: `"hello"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
