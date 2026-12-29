# Run Async Tasks Sequentially

**Level:** Intermediate · **Topics:** Promises, Async/Await

## Task

Execute an array of async factory functions one after another and return results array. Implement `runSequential(tasks)` and export `{ runSequential }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/run-async-tasks-sequentially.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs run-async-tasks-sequentially starter` from the repository root.
4. Review the [sample solution](../solution/run-async-tasks-sequentially.cjs) and compare approaches.

## Solution explained

**English:** Await task functions one by one, storing results in invocation order.

## Example

```js
runSequential([async () => 1, async () => 2, async () => 3]);
```

Expected output:

```text
[1,2,3]
```

## Full sample solution

```js
async function runSequential(tasks) {
  const out = [];
  for (const t of tasks) out.push(await t());
  return out;
}

module.exports = { runSequential };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await runSequential([async () => 1, async () => 2, async () => 3]);
  ```

  Expected: `[1,2,3]`

- **Handles alternate/edge case**

  ```js
  return await runSequential([]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return await runSequential([() => 10]);
  ```

  Expected: `[10]`

**Hinglish:** for-of mein await t() next task start hone se pehle complete karta hai. Result sequence input order.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
