# Capitalize First Letter of Each Word

**Level:** Beginner · **Topics:** Strings

## Task

Implement `capitalizeWords(str)` and export `{ capitalizeWords }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/capitalize-first-letter-of-each-word.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs capitalize-first-letter-of-each-word starter` from the repository root.
4. Review the [sample solution](../solution/capitalize-first-letter-of-each-word.cjs) and compare approaches.

## Solution explained

**English:** Split into words, uppercase initial letter, lowercase remainder, then rejoin.

## Example

```js
capitalizeWords('hello world js');
```

Expected output:

```text
"Hello World Js"
```

## Full sample solution

```js
function capitalizeWords(str) {
  return String(str)
    .split(/\s+/)
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ''))
    .join(' ')
    .trim();
}

module.exports = { capitalizeWords };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return capitalizeWords('hello world js');
  ```

  Expected: `"Hello World Js"`

- **Handles alternate/edge case**

  ```js
  return capitalizeWords('');
  ```

  Expected: `""`

- **Handles minimal/empty case**

  ```js
  return capitalizeWords('MOHIT');
  ```

  Expected: `"Mohit"`

**Hinglish:** Whitespace normalize karke har word ka first capital aur baaki small, space se join.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
