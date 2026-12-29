# Debounce Async Function Returning Promise

**Level:** Advanced · **Topics:** Promises, Timers

## Task

Implement `debouncePromise(fn, ms)` and export `{ debouncePromise }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/debounce-async-function-returning-promise.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs debounce-async-function-returning-promise starter` from the repository root.
4. Review the [sample solution](../solution/debounce-async-function-returning-promise.cjs) and compare approaches.

## Solution explained

**English:** Debounce asynchronous invocations and settle all waiters for the burst with the latest call result.

## Example

```js
const d = debouncePromise(async (x) => x * 2, 20);
const res = await Promise.all([d(2), d(5)]);
return res;
```

Expected output:

```text
[10,10]
```

## Full sample solution

```js
function debouncePromise(fn, ms) {
  let timer,
    waiters = [];
  return (...args) =>
    new Promise((resolve, reject) => {
      clearTimeout(timer);
      waiters.push({ resolve, reject });
      timer = setTimeout(async () => {
        const cur = waiters;
        waiters = [];
        try {
          const v = await fn(...args);
          cur.forEach((w) => w.resolve(v));
        } catch (e) {
          cur.forEach((w) => w.reject(e));
        }
      }, ms);
    });
}

module.exports = { debouncePromise };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const d = debouncePromise(async (x) => x * 2, 20);
  const res = await Promise.all([d(2), d(5)]);
  return res;
  ```

  Expected: `[10,10]`

- **Handles alternate/edge case**

  ```js
  const d = debouncePromise(async (x) => x + 1, 10);
  return await d(4);
  ```

  Expected: `5`

- **Handles minimal/empty case**

  ```js
  const d = debouncePromise(async () => {
    throw 'err';
  }, 10);
  try {
    await d();
    return 'ok';
  } catch (e) {
    return e;
  }
  ```

  Expected: `"err"`

**Hinglish:** Each call promise waiter register aur timer reset. Latest args se fn run, burst ke all promises same value/error receive.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
