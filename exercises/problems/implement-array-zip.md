# Implement Array Zip

**Level:** Beginner · **Topics:** Arrays

## Task

Combine elements from two arrays index-by-index into pairs. Implement `zip(a, b)` and export `{ zip }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-array-zip.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-array-zip starter` from the repository root.
4. Review the [sample solution](../solution/implement-array-zip.cjs) and compare approaches.

## Solution explained

**English:** Pair aligned positions until the longer input ends, filling missing/nullish entries with null.

## Example

```js
zip(['a', 'b'], [1, 2]);
```

Expected output:

```text
[["a",1],["b",2]]
```

## Full sample solution

```js
function zip(a, b) {
  const len = Math.max(a.length, b.length);
  const out = [];
  for (let i = 0; i < len; i++) out.push([a[i] ?? null, b[i] ?? null]);
  return out;
}

module.exports = { zip };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return zip(['a', 'b'], [1, 2]);
  ```

  Expected: `[["a",1],["b",2]]`

- **Handles alternate/edge case**

  ```js
  return zip([1], [2, 3]);
  ```

  Expected: `[[1,2],[null,3]]`

- **Handles minimal/empty case**

  ```js
  return zip([], []);
  ```

  Expected: `[]`

**Hinglish:** Dono arrays max length tak index-wise pair; missing ya undefined/null ke liye null placeholder.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
