# Drop First N Elements

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `drop(arr, n = 1)` and export `{ drop }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
drop([1,2,3], 2);
```
Expected output:

```text
[3]
```

## Start

1. Open [starter code](../starter/drop-first-n-elements.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs drop-first-n-elements starter` from the repository root.
4. Review the [sample solution](../solution/drop-first-n-elements.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return drop([1,2,3], 2);
  ```

  Expected: `[3]`

- **Handles alternate/edge case**

  ```js
  return drop([1,2], 0);
  ```

  Expected: `[1,2]`

- **Handles minimal/empty case**

  ```js
  return drop([1], 5);
  ```

  Expected: `[]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
