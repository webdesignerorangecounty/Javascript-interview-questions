# Async Retry With Delay Backoff

**Level:** Intermediate · **Topics:** Promises, Timers

## Task

Implement `retryDelay(fn, retries, delayMs)` and export `{ retryDelay }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
let a=0; return await retryDelay(async()=>{a++; if(a<2) throw 'x'; return 'done';}, 2, 10);
```
Expected output:

```text
"done"
```

## Start

1. Open [starter code](../starter/async-retry-with-delay-backoff.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs async-retry-with-delay-backoff starter` from the repository root.
4. Review the [sample solution](../solution/async-retry-with-delay-backoff.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  let a=0; return await retryDelay(async()=>{a++; if(a<2) throw 'x'; return 'done';}, 2, 10);
  ```

  Expected: `"done"`

- **Handles alternate/edge case**

  ```js
  try{await retryDelay(async()=>{throw 'err';}, 1, 5); return 'ok';}catch(e){return e;}
  ```

  Expected: `"err"`

- **Handles minimal/empty case**

  ```js
  return await retryDelay(async()=>7, 0, 5);
  ```

  Expected: `7`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
