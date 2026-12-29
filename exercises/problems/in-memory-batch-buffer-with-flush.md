# In-Memory Batch Buffer With Flush

**Level:** Intermediate · **Topics:** Closures, Arrays

## Task

Implement `createBatcher(size)` and export `{ createBatcher }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
const b = createBatcher(2); b.push(1); b.push(2); b.push(3); return b.flush();
```
Expected output:

```text
[[1,2],[3]]
```

## Start

1. Open [starter code](../starter/in-memory-batch-buffer-with-flush.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs in-memory-batch-buffer-with-flush starter` from the repository root.
4. Review the [sample solution](../solution/in-memory-batch-buffer-with-flush.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  const b = createBatcher(2); b.push(1); b.push(2); b.push(3); return b.flush();
  ```

  Expected: `[[1,2],[3]]`

- **Handles alternate/edge case**

  ```js
  const b = createBatcher(3); return b.flush();
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  const b = createBatcher(2); b.push(9); b.push(8); return b.flush();
  ```

  Expected: `[[9,8]]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
