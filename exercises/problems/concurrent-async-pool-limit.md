# Concurrent Async Pool Limit

**Level:** Advanced · **Topics:** Promises, Async/Await

## Task

Execute async task functions with at most `concurrency` running at once. Implement `promisePool(tasks, concurrency = 2)` and export `{ promisePool }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
promisePool([async()=>1, async()=>2, async()=>3], 2);
```
Expected output:

```text
[1,2,3]
```

## Start

1. Open [starter code](../starter/concurrent-async-pool-limit.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs concurrent-async-pool-limit starter` from the repository root.
4. Review the [sample solution](../solution/concurrent-async-pool-limit.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return await promisePool([async()=>1, async()=>2, async()=>3], 2);
  ```

  Expected: `[1,2,3]`

- **Handles alternate/edge case**

  ```js
  return await promisePool([], 3);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return await promisePool([async()=>'a'], 1);
  ```

  Expected: `["a"]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
