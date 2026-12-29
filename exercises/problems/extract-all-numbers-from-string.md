# Extract All Numbers From String

**Level:** Beginner · **Topics:** Strings, Regex

## Task

Implement `extractNumbers(str)` and export `{ extractNumbers }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/extract-all-numbers-from-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs extract-all-numbers-from-string starter` from the repository root.
4. Review the [sample solution](../solution/extract-all-numbers-from-string.cjs) and compare approaches.

## Solution explained

**English:** Use a regex for optional minus and digits; convert each match to a Number.

## Example

```js
extractNumbers('order 42 costs -5 dollars and 19 cents');
```

Expected output:

```text
[42,-5,19]
```

## Full sample solution

```js
function extractNumbers(str) {
  return (String(str).match(/-?\d+/g) || []).map(Number);
}

module.exports = { extractNumbers };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return extractNumbers('order 42 costs -5 dollars and 19 cents');
  ```

  Expected: `[42,-5,19]`

- **Handles alternate/edge case**

  ```js
  return extractNumbers('none');
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return extractNumbers('100');
  ```

  Expected: `[100]`

**Hinglish:** Text mein signed integer substrings regex se find karo, Number map return. Decimal/exponent parsing is simplified contract se alag.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
