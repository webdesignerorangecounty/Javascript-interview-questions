# Async Retry With Fixed Delay

**Level:** Intermediate · **Topics:** Promises, Timers

## Task

Retry an asynchronous operation up to the requested retry count, waiting the fixed delay between failures. Implement retryDelay(fn, retries, delayMs).

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/async-retry-with-delay-backoff.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs async-retry-with-delay-backoff starter` from the repository root.
4. Review the [sample solution](../solution/async-retry-with-delay-backoff.cjs) and compare approaches.

## Solution explained

**English:** Retry after a fixed timer delay until attempts are exhausted; propagate final rejection.

## Example

```js
let a = 0;
return await retryDelay(
  async () => {
    a++;
    if (a < 2) throw 'x';
    return 'done';
  },
  2,
  10
);
```

Expected output:

```text
"done"
```

## Full sample solution

```js
async function retryDelay(fn, retries, delayMs) {
  return (async () => {
    for (let i = 0; ; i++) {
      try {
        return await fn();
      } catch (e) {
        if (i >= retries) throw e;
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
  })();
}

module.exports = { retryDelay };
```

## Fixture contract

- **Handles standard input case**

  ```js
  let a = 0;
  return await retryDelay(
    async () => {
      a++;
      if (a < 2) throw 'x';
      return 'done';
    },
    2,
    10
  );
  ```

  Expected: `"done"`

- **Handles alternate/edge case**

  ```js
  try {
    await retryDelay(
      async () => {
        throw 'err';
      },
      1,
      5
    );
    return 'ok';
  } catch (e) {
    return e;
  }
  ```

  Expected: `"err"`

- **Handles minimal/empty case**

  ```js
  return await retryDelay(async () => 7, 0, 5);
  ```

  Expected: `7`

**Hinglish:** fn fail ho toh configured delay await, phir next try. Ye fixed delay implementation hai, exponential backoff nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
