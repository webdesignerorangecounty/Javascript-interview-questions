# Process Items in Async Batches

**Level:** Intermediate · **Topics:** Promises, Arrays

## Task

Implement `batchAsync(items, size, fn)` and export `{ batchAsync }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/process-items-in-async-batches.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs process-items-in-async-batches starter` from the repository root.
4. Review the [sample solution](../solution/process-items-in-async-batches.cjs) and compare approaches.

## Solution explained

**English:** Split items into fixed-size groups, await parallel results within each group, and append in order.

## Example

```js
batchAsync([1, 2, 3, 4, 5], 2, async (x) => x * 10);
```

Expected output:

```text
[10,20,30,40,50]
```

## Full sample solution

```js
async function batchAsync(items, size, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += size) {
    const part = await Promise.all(items.slice(i, i + size).map(fn));
    out.push(...part);
  }
  return out;
}

module.exports = { batchAsync };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await batchAsync([1, 2, 3, 4, 5], 2, async (x) => x * 10);
  ```

  Expected: `[10,20,30,40,50]`

- **Handles alternate/edge case**

  ```js
  return await batchAsync([], 2, async (x) => x);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return await batchAsync([7], 5, async (x) => x + 1);
  ```

  Expected: `[8]`

**Hinglish:** Batch slice par Promise.all simultaneous mapping; next batch tab start jab current complete, output original order.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
