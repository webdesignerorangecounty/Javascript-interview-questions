# Implement String padStart Practice implementation of

**Level:** Beginner · **Topics:** Strings

## Task

Implement `padLeft(s, targetLen, fill = ' ')` and export `{ padLeft }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-string-padstart-practice-implementation-of.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-string-padstart-practice-implementation-of starter` from the repository root.
4. Review the [sample solution](../solution/implement-string-padstart-practice-implementation-of.cjs) and compare approaches.

## Solution explained

**English:** Build enough repeated fill text, slice exact required prefix, prepend to original string.

## Example

```js
padLeft('5', 3, '0');
```

Expected output:

```text
"005"
```

## Full sample solution

```js
function padLeft(s, targetLen, fill = ' ') {
  let str = String(s);
  if (str.length >= targetLen) return str;
  const padLen = targetLen - str.length;
  let prefix = '';
  while (prefix.length < padLen) prefix += fill;
  return prefix.slice(0, padLen) + str;
}

module.exports = { padLeft };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return padLeft('5', 3, '0');
  ```

  Expected: `"005"`

- **Handles alternate/edge case**

  ```js
  return padLeft('1234', 2, '0');
  ```

  Expected: `"1234"`

- **Handles minimal/empty case**

  ```js
  return padLeft('a', 3, 'xy');
  ```

  Expected: `"xya"`

**Hinglish:** TargetLen-currentLen pad length; fill repeat until sufficient aur exact prefix slice. Nonempty fill contract.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
