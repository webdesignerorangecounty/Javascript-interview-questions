# Find Array Median

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Implement `median(arr)` and export `{ median }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
[median([3,1,2]), median([1,2,3,4])];
```
Expected output:

```text
[2,2.5]
```

## Start

1. Open [starter code](../starter/find-array-median.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-array-median starter` from the repository root.
4. Review the [sample solution](../solution/find-array-median.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return [median([3,1,2]), median([1,2,3,4])];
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

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
