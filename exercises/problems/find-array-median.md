# Find Array Median

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Implement `median(arr)` and export `{ median }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/find-array-median.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-array-median starter` from the repository root.
4. Review the [sample solution](../solution/find-array-median.cjs) and compare approaches.

## Solution explained

**English:** Sort values; choose center for odd length or mean of two centers for even.

## Example

```js
[median([3, 1, 2]), median([1, 2, 3, 4])];
```

Expected output:

```text
[2,2.5]
```

## Full sample solution

```js
function median(arr) {
  if (!arr.length) return null;
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

module.exports = { median };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [median([3, 1, 2]), median([1, 2, 3, 4])];
  ```

  Expected: `[2,2.5]`

- **Handles alternate/edge case**

  ```js
  return median([]);
  ```

  Expected: `null`

- **Handles minimal/empty case**

  ```js
  return median([9]);
  ```

  Expected: `9`

**Hinglish:** Sorted copy ke odd center directly, even middle pair average; empty contract null.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
