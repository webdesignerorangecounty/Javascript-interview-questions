# Convert camelCase/Space to kebab-case

**Level:** Beginner · **Topics:** Strings

## Task

Implement `kebabCase(str)` and export `{ kebabCase }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/convert-camelcase-space-to-kebab-case.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-camelcase-space-to-kebab-case starter` from the repository root.
4. Review the [sample solution](../solution/convert-camelcase-space-to-kebab-case.cjs) and compare approaches.

## Solution explained

**English:** Insert separators at camel transitions and spaces, lowercase, and normalize into kebab case.

## Example

```js
kebabCase('backgroundColorPrimary');
```

Expected output:

```text
"background-color-primary"
```

## Full sample solution

```js
function kebabCase(str) {
  return String(str)
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
}

module.exports = { kebabCase };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return kebabCase('backgroundColorPrimary');
  ```

  Expected: `"background-color-primary"`

- **Handles alternate/edge case**

  ```js
  return kebabCase('hello world');
  ```

  Expected: `"hello-world"`

- **Handles minimal/empty case**

  ```js
  return kebabCase('btn');
  ```

  Expected: `"btn"`

**Hinglish:** Camel boundary aur whitespace ko hyphens mein convert, lower-case se URL-style words.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
