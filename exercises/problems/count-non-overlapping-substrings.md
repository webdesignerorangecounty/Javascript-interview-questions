# Count Non-Overlapping Substrings

**Level:** Beginner · **Topics:** Strings

## Task

Implement `countSubstr(str, sub)` and export `{ countSubstr }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
countSubstr('ababab', 'ab');
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/count-non-overlapping-substrings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-non-overlapping-substrings starter` from the repository root.
4. Review the [sample solution](../solution/count-non-overlapping-substrings.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return countSubstr('ababab', 'ab');
  ```

  Expected: `3`

- **Handles alternate/edge case**

  ```js
  return countSubstr('aaaa', 'aa');
  ```

  Expected: `2`

- **Handles minimal/empty case**

  ```js
  return countSubstr('abc', '');
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
