# Find First Non-Repeating Character

**Level:** Beginner · **Topics:** Strings, Map

## Task

Implement `firstUniqueChar(str)` and export `{ firstUniqueChar }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
firstUniqueChar('leetcode');
```
Expected output:

```text
"l"
```

## Start

1. Open [starter code](../starter/find-first-non-repeating-character.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-first-non-repeating-character starter` from the repository root.
4. Review the [sample solution](../solution/find-first-non-repeating-character.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return firstUniqueChar('leetcode');
  ```

  Expected: `"l"`

- **Handles alternate/edge case**

  ```js
  return firstUniqueChar('aabb');
  ```

  Expected: `null`

- **Handles minimal/empty case**

  ```js
  return firstUniqueChar('stress');
  ```

  Expected: `"t"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
