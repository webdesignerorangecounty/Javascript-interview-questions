# Flatten Array Exactly One Level

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `flattenOnce(arr)` and export `{ flattenOnce }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/flatten-array-exactly-one-level.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs flatten-array-exactly-one-level starter` from the repository root.
4. Review the [sample solution](../solution/flatten-array-exactly-one-level.cjs) and compare approaches.

## Solution explained

**English:** Expand array-valued elements exactly once, leaving deeper arrays nested.

## Example

```js
flattenOnce([1, [2, [3]], 4]);
```

Expected output:

```text
[1,2,[3],4]
```

## Full sample solution

```js
function flattenOnce(arr) {
  const out = [];
  for (const x of arr)
    if (Array.isArray(x)) out.push(...x);
    else out.push(x);
  return out;
}

module.exports = { flattenOnce };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return flattenOnce([1, [2, [3]], 4]);
  ```

  Expected: `[1,2,[3],4]`

- **Handles alternate/edge case**

  ```js
  return flattenOnce([]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return flattenOnce([[1], [2]]);
  ```

  Expected: `[1,2]`

**Hinglish:** Top-level item array ho toh its elements push; nonarray direct push. Recursion nahi so exactly one-level flatten.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
