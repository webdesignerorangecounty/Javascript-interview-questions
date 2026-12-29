# Check String Rotation Match

**Level:** Beginner · **Topics:** Strings

## Task

Return true if `s` can become `goal` after cyclic shifts. Implement `rotateString(s, goal)` and export `{ rotateString }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-string-rotation-match.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-string-rotation-match starter` from the repository root.
4. Review the [sample solution](../solution/check-string-rotation-match.cjs) and compare approaches.

## Solution explained

**English:** Require equal lengths and check if goal occurs as substring inside s+s.

## Example

```js
[rotateString('abcde', 'cdeab'), rotateString('abcde', 'abced')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function rotateString(s, goal) {
  return s.length === goal.length && (s + s).includes(goal);
}

module.exports = { rotateString };
```

## Fixture contract

- **Standard example case**

  ```js
  return [rotateString('abcde', 'cdeab'), rotateString('abcde', 'abced')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return rotateString('', '');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return rotateString('a', 'aa');
  ```

  Expected: `false`

**Hinglish:** Rotation cut-and-join ko doubled string mein substring represent kar sakte hain. Length same required.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
