# Convert RGB to Hex Color

**Level:** Beginner · **Topics:** Strings, Math

## Task

Convert `r, g, b` integers (0–255) into lowercase `#rrggbb` hex. Implement `rgbToHex(r, g, b)` and export `{ rgbToHex }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/convert-rgb-to-hex-color.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-rgb-to-hex-color starter` from the repository root.
4. Review the [sample solution](../solution/convert-rgb-to-hex-color.cjs) and compare approaches.

## Solution explained

**English:** Clamp integral channels to 0-255 and emit two hexadecimal digits per channel.

## Example

```js
rgbToHex(124, 58, 237);
```

Expected output:

```text
"#7c3aed"
```

## Full sample solution

```js
function rgbToHex(r, g, b) {
  const toH = (n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0');
  return '#' + toH(r) + toH(g) + toH(b);
}

module.exports = { rgbToHex };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return rgbToHex(124, 58, 237);
  ```

  Expected: `"#7c3aed"`

- **Handles alternate/edge case**

  ```js
  return rgbToHex(255, 255, 255);
  ```

  Expected: `"#ffffff"`

- **Handles minimal/empty case**

  ```js
  return rgbToHex(0, 15, 255);
  ```

  Expected: `"#000fff"`

**Hinglish:** RGB values valid range mein clamp, hex string ko length 2 pad aur '#' ke baad concatenate.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
