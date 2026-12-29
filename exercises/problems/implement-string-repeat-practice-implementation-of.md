# Implement String Repeat Practice implementation of

**Level:** Beginner · **Topics:** Strings

## Task

Implement `repeatStr(s, count)` and export `{ repeatStr }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-string-repeat-practice-implementation-of.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-string-repeat-practice-implementation-of starter` from the repository root.
4. Review the [sample solution](../solution/implement-string-repeat-practice-implementation-of.cjs) and compare approaches.

## Solution explained

**English:** Repeat-string implementation concatenates the original text count times.

## Example

```js
repeatStr('ab', 3);
```

Expected output:

```text
"ababab"
```

## Full sample solution

```js
function repeatStr(s, count) {
  let out = '';
  for (let i = 0; i < count; i++) out += s;
  return out;
}

module.exports = { repeatStr };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return repeatStr('ab', 3);
  ```

  Expected: `"ababab"`

- **Handles alternate/edge case**

  ```js
  return repeatStr('x', 0);
  ```

  Expected: `""`

- **Handles minimal/empty case**

  ```js
  return repeatStr('js', 1);
  ```

  Expected: `"js"`

**Hinglish:** Loop count baar s append. Valid nonnegative integer count contract; built-in repeat ki full RangeError semantics nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
