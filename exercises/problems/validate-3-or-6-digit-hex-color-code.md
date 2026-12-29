# Validate 3 or 6 Digit Hex Color Code

**Level:** Beginner · **Topics:** Strings, Regex

## Task

Return true if string matches `#fff` or `#7c3aed` case-insensitively. Implement `isHexColor(s)` and export `{ isHexColor }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/validate-3-or-6-digit-hex-color-code.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs validate-3-or-6-digit-hex-color-code starter` from the repository root.
4. Review the [sample solution](../solution/validate-3-or-6-digit-hex-color-code.cjs) and compare approaches.

## Solution explained

**English:** Match leading hash with exactly three or six hexadecimal characters under the specified color format.

## Example

```js
[isHexColor('#7c3aed'), isHexColor('#FFF'), isHexColor('123456')];
```

Expected output:

```text
[true,true,false]
```

## Full sample solution

```js
function isHexColor(s) {
  return /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(s));
}

module.exports = { isHexColor };
```

## Fixture contract

- **Handles standard input**

  ```js
  return [isHexColor('#7c3aed'), isHexColor('#FFF'), isHexColor('123456')];
  ```

  Expected: `[true,true,false]`

- **Handles alternate/edge case**

  ```js
  return isHexColor('#gggggg');
  ```

  Expected: `false`

- **Handles boundary case**

  ```js
  return isHexColor('#12ab');
  ```

  Expected: `false`

**Hinglish:** Hash ke baad exactly 3 ya 6 hex digits regex se verify karo. CSS named colors aur alpha variants is contract mein nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
