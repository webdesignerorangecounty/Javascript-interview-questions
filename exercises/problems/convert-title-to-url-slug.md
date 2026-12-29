# Convert Title to URL Slug

**Level:** Beginner · **Topics:** Strings

## Task

Implement `slugify(str)` and export `{ slugify }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
slugify('Learn Next.js 16 & React!');
```
Expected output:

```text
"learn-next-js-16-react"
```

## Start

1. Open [starter code](../starter/convert-title-to-url-slug.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-title-to-url-slug starter` from the repository root.
4. Review the [sample solution](../solution/convert-title-to-url-slug.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return slugify('Learn Next.js 16 & React!');
  ```

  Expected: `"learn-next-js-16-react"`

- **Handles alternate/edge case**

  ```js
  return slugify('  Hello  World ');
  ```

  Expected: `"hello-world"`

- **Handles minimal/empty case**

  ```js
  return slugify('---');
  ```

  Expected: `""`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
