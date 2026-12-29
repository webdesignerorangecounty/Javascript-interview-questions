# Compact Array (Strip Falsy)

**Level:** Beginner · **Topics:** Arrays

## Task

Remove `false`, `null`, `0`, `""`, `undefined`, and `NaN` from an array. Implement `compact(arr)` and export `{ compact }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/compact-array-strip-falsy.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs compact-array-strip-falsy starter` from the repository root.
4. Review the [sample solution](../solution/compact-array-strip-falsy.cjs) and compare approaches.

## Solution explained

**English:** Use Boolean truthiness as the filter predicate.

## Example

```js
compact([0, 1, false, 2, '', 3, null, undefined, NaN]);
```

Expected output:

```text
[1,2,3]
```

## Full sample solution

```js
function compact(arr) {
  return arr.filter(Boolean);
}

module.exports = { compact };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return compact([0, 1, false, 2, '', 3, null, undefined, NaN]);
  ```

  Expected: `[1,2,3]`

- **Handles alternate/edge case**

  ```js
  return compact([false, null]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return compact(['a']);
  ```

  Expected: `["a"]`

**Hinglish:** Boolean false wale 0, false, null, undefined, NaN aur empty string remove; baaki values preserve.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
