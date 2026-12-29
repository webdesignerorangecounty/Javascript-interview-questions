# Sliding Window Subarrays

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `windows(arr, k)` and export `{ windows }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
windows([1,2,3,4], 2);
```
Expected output:

```text
[[1,2],[2,3],[3,4]]
```

## Start

1. Open [starter code](../starter/sliding-window-subarrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sliding-window-subarrays starter` from the repository root.
4. Review the [sample solution](../solution/sliding-window-subarrays.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return windows([1,2,3,4], 2);
  ```

  Expected: `[[1,2],[2,3],[3,4]]`

- **Handles alternate/edge case**

  ```js
  return windows([1], 3);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return windows([1,2], 2);
  ```

  Expected: `[[1,2]]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
