# Wrap Promise With Timeout

**Level:** Intermediate · **Topics:** Promises, Timers

## Task

Reject with `'Timeout'` if promise does not settle within `ms`. Implement `withTimeout(promise, ms)` and export `{ withTimeout }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/wrap-promise-with-timeout.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs wrap-promise-with-timeout starter` from the repository root.
4. Review the [sample solution](../solution/wrap-promise-with-timeout.cjs) and compare approaches.

## Solution explained

**English:** Race the source promise against a timer rejection; the winner controls the wrapper result.

## Example

```js
withTimeout(Promise.resolve('ok'), 50);
```

Expected output:

```text
"ok"
```

## Full sample solution

```js
async function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, rej) => setTimeout(() => rej(new Error('Timeout')), ms)),
  ]);
}

module.exports = { withTimeout };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await withTimeout(Promise.resolve('ok'), 50);
  ```

  Expected: `"ok"`

- **Handles alternate/edge case**

  ```js
  try {
    await withTimeout(new Promise((r) => setTimeout(() => r('late'), 60)), 15);
    return 'ok';
  } catch (e) {
    return e.message;
  }
  ```

  Expected: `"Timeout"`

- **Handles minimal/empty case**

  ```js
  return await withTimeout(Promise.resolve(123), 20);
  ```

  Expected: `123`

**Hinglish:** Timer elapsed par timeout reject, source pehle settle toh uska result. Race underlying operation ko automatically cancel nahi karta.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
