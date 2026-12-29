# Parse Hex Color to RGB

**Level:** Beginner · **Topics:** Strings, Math

## Task

Convert `#rrggbb` or `#rgb` hex color string into `{ r, g, b }`. Implement `hexToRgb(hex)` and export `{ hexToRgb }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
hexToRgb('#7c3aed');
```
Expected output:

```text
{"r":124,"g":58,"b":237}
```

## Start

1. Open [starter code](../starter/parse-hex-color-to-rgb.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs parse-hex-color-to-rgb starter` from the repository root.
4. Review the [sample solution](../solution/parse-hex-color-to-rgb.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return hexToRgb('#7c3aed');
  ```

  Expected: `{"r":124,"g":58,"b":237}`

- **Handles alternate/edge case**

  ```js
  return hexToRgb('#fff');
  ```

  Expected: `{"r":255,"g":255,"b":255}`

- **Handles minimal/empty case**

  ```js
  return hexToRgb('#000000');
  ```

  Expected: `{"r":0,"g":0,"b":0}`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
