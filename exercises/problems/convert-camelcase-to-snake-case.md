# Convert camelCase to snake_case

**Level:** Beginner · **Topics:** Strings

## Task

Convert a camelCase identifier string into snake_case. Implement `toSnakeCase(str)` and export `{ toSnakeCase }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
toSnakeCase('userFirstName');
```
Expected output:

```text
"user_first_name"
```

## Start

1. Open [starter code](../starter/convert-camelcase-to-snake-case.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-camelcase-to-snake-case starter` from the repository root.
4. Review the [sample solution](../solution/convert-camelcase-to-snake-case.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return toSnakeCase('userFirstName');
  ```

  Expected: `"user_first_name"`

- **Handles alternate/edge case**

  ```js
  return toSnakeCase('apiV2Url');
  ```

  Expected: `"api_v2_url"`

- **Handles minimal/empty case**

  ```js
  return toSnakeCase('simple');
  ```

  Expected: `"simple"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
