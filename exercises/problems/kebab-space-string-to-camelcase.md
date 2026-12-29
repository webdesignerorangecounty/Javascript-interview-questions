# Kebab & Space String to camelCase

**Level:** Beginner · **Topics:** Strings

## Task

Implement `camelize(str)` and export `{ camelize }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/kebab-space-string-to-camelcase.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs kebab-space-string-to-camelcase starter` from the repository root.
4. Review the [sample solution](../solution/kebab-space-string-to-camelcase.cjs) and compare approaches.

## Solution explained

**English:** Split or match delimiters and convert following character to uppercase for camel case.

## Example

```js
camelize('font-size-small');
```

Expected output:

```text
"fontSizeSmall"
```

## Full sample solution

```js
function camelize(str) {
  return String(str)
    .trim()
    .replace(/[-_\s]+(.)?/g, (_, c) => (c ? c.toUpperCase() : ''));
}

module.exports = { camelize };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return camelize('font-size-small');
  ```

  Expected: `"fontSizeSmall"`

- **Handles alternate/edge case**

  ```js
  return camelize('hello world');
  ```

  Expected: `"helloWorld"`

- **Handles minimal/empty case**

  ```js
  return camelize('plain');
  ```

  Expected: `"plain"`

**Hinglish:** Kebab/space separators hata ke next letter capital karo. First segment ka normalized form retain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
