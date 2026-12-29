# Debounce Async Function Returning Promise

**Level:** Advanced · **Topics:** Promises, Timers

## Task

Implement `debouncePromise(fn, ms)` and export `{ debouncePromise }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
const d = debouncePromise(async x => x * 2, 20); const res = await Promise.all([d(2), d(5)]); return res;
```
Expected output:

```text
[10,10]
```

## Start

1. Open [starter code](../starter/debounce-async-function-returning-promise.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs debounce-async-function-returning-promise starter` from the repository root.
4. Review the [sample solution](../solution/debounce-async-function-returning-promise.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  const d = debouncePromise(async x => x * 2, 20); const res = await Promise.all([d(2), d(5)]); return res;
  ```

  Expected: `[10,10]`

- **Handles alternate/edge case**

  ```js
  const d = debouncePromise(async x => x + 1, 10); return await d(4);
  ```

  Expected: `5`

- **Handles minimal/empty case**

  ```js
  const d = debouncePromise(async () => { throw 'err'; }, 10); try{ await d(); return 'ok'; }catch(e){ return e; }
  ```

  Expected: `"err"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
