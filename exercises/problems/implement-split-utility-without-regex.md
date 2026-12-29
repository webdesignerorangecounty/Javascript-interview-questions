# Implement Split Utility Without Regex

**Level:** Beginner · **Topics:** Strings

## Task

Implement `splitBy(str, sep)` and export `{ splitBy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
splitBy('a,b,c', ',');
```
Expected output:

```text
["a","b","c"]
```

## Start

1. Open [starter code](../starter/implement-split-utility-without-regex.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-split-utility-without-regex starter` from the repository root.
4. Review the [sample solution](../solution/implement-split-utility-without-regex.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return splitBy('a,b,c', ',');
  ```

  Expected: `["a","b","c"]`

- **Handles alternate/edge case**

  ```js
  return splitBy('abc', '');
  ```

  Expected: `["a","b","c"]`

- **Handles minimal/empty case**

  ```js
  return splitBy('hello', ',');
  ```

  Expected: `["hello"]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
