# Concurrent Async Pool Limit

**Level:** Advanced · **Topics:** Promises, Async/Await

## Task

Execute async task functions with at most `concurrency` running at once. Implement `promisePool(tasks, concurrency = 2)` and export `{ promisePool }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Positive integer concurrency; a rejected task rejects the pool result (already-started work is not canceled).

## Start

1. Open [starter code](../starter/concurrent-async-pool-limit.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs concurrent-async-pool-limit starter` from the repository root.
4. Review the [sample solution](../solution/concurrent-async-pool-limit.cjs) and compare approaches.

## Solution explained

**English:** Start a bounded number of workers sharing a next-task index; store each result at its original position.

## Example

```js
promisePool([async () => 1, async () => 2, async () => 3], 2);
```

Expected output:

```text
[1,2,3]
```

## Full sample solution

```js
async function promisePool(tasks, concurrency = 2) {
  if (!Number.isInteger(concurrency) || concurrency < 1)
    throw new RangeError('Positive integer concurrency required');
  const results = new Array(tasks.length);
  let idx = 0;
  async function worker() {
    while (idx < tasks.length) {
      const cur = idx++;
      results[cur] = await tasks[cur]();
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(concurrency, tasks.length) }, worker)
  );
  return results;
}

module.exports = { promisePool };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await promisePool([async () => 1, async () => 2, async () => 3], 2);
  ```

  Expected: `[1,2,3]`

- **Handles alternate/edge case**

  ```js
  return await promisePool([], 3);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return await promisePool([async () => 'a'], 1);
  ```

  Expected: `["a"]`

- **Additional boundary regression**

  ```js
  let failed = false;
  try {
    await promisePool([() => 1], 0);
  } catch (e) {
    failed = e instanceof RangeError;
  }
  return [failed, await promisePool([], 2)];
  ```

  Expected: `[true,[]]`

**Hinglish:** Concurrency positive integer validate; workers next index claim karte hain. Completion alag ho sakti hai, result position stable.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
