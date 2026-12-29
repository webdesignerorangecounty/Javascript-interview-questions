# Implement Practice implementation of trimString

**Level:** Beginner · **Topics:** Strings

## Task

Implement `trimStr(s)` and export `{ trimStr }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-practice-implementation-of-trimstring.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-practice-implementation-of-trimstring starter` from the repository root.
4. Review the [sample solution](../solution/implement-practice-implementation-of-trimstring.cjs) and compare approaches.

## Solution explained

**English:** Remove leading and trailing whitespace with anchored regex replacements.

## Example

```js
trimStr('   mohit decodes \n ');
```

Expected output:

```text
"mohit decodes"
```

## Full sample solution

```js
function trimStr(s) {
  return String(s).replace(/^\s+|\s+$/g, '');
}

module.exports = { trimStr };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return trimStr('   mohit decodes \n ');
  ```

  Expected: `"mohit decodes"`

- **Handles alternate/edge case**

  ```js
  return trimStr('   ');
  ```

  Expected: `""`

- **Handles minimal/empty case**

  ```js
  return trimStr('ok');
  ```

  Expected: `"ok"`

**Hinglish:** Regex start/end whitespace remove; beech ke spaces preserved. String conversion se input contract.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
