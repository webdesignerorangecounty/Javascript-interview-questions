# Async Map With Order Preservation

**Level:** Intermediate · **Topics:** Promises, Async/Await

## Task

Implement `mapAsync(arr, fn)` and export `{ mapAsync }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/async-map-with-order-preservation.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs async-map-with-order-preservation starter` from the repository root.
4. Review the [sample solution](../solution/async-map-with-order-preservation.cjs) and compare approaches.

## Solution explained

**English:** Map tasks to promises and collect with Promise.all, retaining input order.

## Example

```js
mapAsync([1, 2, 3], async (x) => x * x);
```

Expected output:

```text
[1,4,9]
```

## Full sample solution

```js
async function mapAsync(arr, fn) {
  return Promise.all(arr.map((x, i) => fn(x, i)));
}

module.exports = { mapAsync };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await mapAsync([1, 2, 3], async (x) => x * x);
  ```

  Expected: `[1,4,9]`

- **Handles alternate/edge case**

  ```js
  return await mapAsync([], async (x) => x);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return await mapAsync(['a'], async (s, i) => s + i);
  ```

  Expected: `["a0"]`

**Hinglish:** Async callback operations parallel start, Promise.all result input indices maintain karta hai, not completion order.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
