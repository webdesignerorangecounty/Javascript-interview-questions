# Debounce With Manual Flush Method

**Level:** Intermediate · **Topics:** Closures, Timers

## Task

Implement `flushDebounce(fn, ms)` and export `{ flushDebounce }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/debounce-with-manual-flush-method.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs debounce-with-manual-flush-method starter` from the repository root.
4. Review the [sample solution](../solution/debounce-with-manual-flush-method.cjs) and compare approaches.

## Solution explained

**English:** Save latest arguments with debounce timeout; flush cancels pending timer and invokes immediately.

## Example

```js
let out = 0;
const d = flushDebounce((x) => {
  out = x;
}, 500);
d(42);
d.flush();
return out;
```

Expected output:

```text
42
```

## Full sample solution

```js
function flushDebounce(fn, ms) {
  let t, lastArgs;
  const d = (...args) => {
    lastArgs = args;
    clearTimeout(t);
    t = setTimeout(() => {
      t = null;
      fn(...lastArgs);
    }, ms);
  };
  d.flush = () => {
    if (t) {
      clearTimeout(t);
      t = null;
      fn(...lastArgs);
    }
  };
  return d;
}

module.exports = { flushDebounce };
```

## Fixture contract

- **Handles standard input case**

  ```js
  let out = 0;
  const d = flushDebounce((x) => {
    out = x;
  }, 500);
  d(42);
  d.flush();
  return out;
  ```

  Expected: `42`

- **Handles alternate/edge case**

  ```js
  let out = 0;
  const d = flushDebounce((x) => {
    out = x;
  }, 20);
  d(7);
  await new Promise((r) => setTimeout(r, 50));
  return out;
  ```

  Expected: `7`

- **Handles minimal/empty case**

  ```js
  let out = 0;
  const d = flushDebounce(() => {
    out++;
  }, 20);
  d.flush();
  return out;
  ```

  Expected: `0`

**Hinglish:** Calls timer reset aur args save. flush pending ho toh clear timeout, latest fn ek baar immediately run.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
