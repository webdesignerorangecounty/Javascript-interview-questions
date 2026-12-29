# Chunk Array Into Sizes

**Level:** Beginner · **Topics:** Arrays

## Task

Split an array into groups of length `size`. Implement `chunk(arr, size = 1)` and export `{ chunk }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/chunk-array-into-sizes.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs chunk-array-into-sizes starter` from the repository root.
4. Review the [sample solution](../solution/chunk-array-into-sizes.cjs) and compare approaches.

## Solution explained

**English:** Advance by a positive chunk size and slice each consecutive segment.

## Example

```js
chunk([1, 2, 3, 4, 5], 2);
```

Expected output:

```text
[[1,2],[3,4],[5]]
```

## Full sample solution

```js
function chunk(arr, size = 1) {
  if (size <= 0) return [];
  const res = [];
  for (let i = 0; i < arr.length; i += size) res.push(arr.slice(i, i + size));
  return res;
}

module.exports = { chunk };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return chunk([1, 2, 3, 4, 5], 2);
  ```

  Expected: `[[1,2],[3,4],[5]]`

- **Handles alternate/edge case**

  ```js
  return chunk([1, 2, 3], 3);
  ```

  Expected: `[[1,2,3]]`

- **Handles minimal/empty case**

  ```js
  return chunk([], 2);
  ```

  Expected: `[]`

**Hinglish:** Index size-size badhao aur slice lo. Last chunk chhota ho sakta hai, nonpositive size par empty output.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
