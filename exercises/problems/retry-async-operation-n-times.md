# Retry Async Operation N Times

**Level:** Intermediate · **Topics:** Promises, Async/Await

## Task

Retry an async function up to `retries` times until it resolves. Implement `retryAsync(fn, retries = 3)` and export `{ retryAsync }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/retry-async-operation-n-times.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs retry-async-operation-n-times starter` from the repository root.
4. Review the [sample solution](../solution/retry-async-operation-n-times.cjs) and compare approaches.

## Solution explained

**English:** Attempt the operation initially and up to the configured retry count, throwing the last failure.

## Example

```js
let n = 0;
return await retryAsync(async () => {
  n++;
  if (n < 3) throw 'no';
  return 'yes';
}, 3);
```

Expected output:

```text
"yes"
```

## Full sample solution

```js
async function retryAsync(fn, retries = 3) {
  let lastErr;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

module.exports = { retryAsync };
```

## Fixture contract

- **Handles standard input case**

  ```js
  let n = 0;
  return await retryAsync(async () => {
    n++;
    if (n < 3) throw 'no';
    return 'yes';
  }, 3);
  ```

  Expected: `"yes"`

- **Handles alternate/edge case**

  ```js
  try {
    await retryAsync(async () => {
      throw 'fail';
    }, 1);
    return 'ok';
  } catch (e) {
    return e;
  }
  ```

  Expected: `"fail"`

- **Handles minimal/empty case**

  ```js
  return await retryAsync(async () => 42, 0);
  ```

  Expected: `42`

**Hinglish:** fn await karo, throw par retry count ke andar dobara. Success immediately return; exhausted par last error.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
