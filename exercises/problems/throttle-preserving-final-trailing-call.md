# Throttle Preserving Final Trailing Call

**Level:** Advanced · **Topics:** Closures, Timers

## Task

Implement `throttleTrailing(fn, ms)` and export `{ throttleTrailing }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/throttle-preserving-final-trailing-call.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs throttle-preserving-final-trailing-call starter` from the repository root.
4. Review the [sample solution](../solution/throttle-preserving-final-trailing-call.cjs) and compare approaches.

## Solution explained

**English:** Invoke leading call immediately; while throttled retain latest trailing arguments and replay on next slot.

## Example

```js
const out = [];
const t = throttleTrailing((x) => out.push(x), 30);
t(1);
t(2);
t(3);
await new Promise((r) => setTimeout(r, 70));
return out;
```

Expected output:

```text
[1,3]
```

## Full sample solution

```js
function throttleTrailing(fn, ms) {
  let wait = false,
    queued = null;
  return function (...args) {
    if (!wait) {
      fn.apply(this, args);
      wait = true;
      const step = () => {
        if (queued) {
          const a = queued;
          queued = null;
          fn.apply(this, a);
          setTimeout(step, ms);
        } else wait = false;
      };
      setTimeout(step, ms);
    } else queued = args;
  };
}

module.exports = { throttleTrailing };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const out = [];
  const t = throttleTrailing((x) => out.push(x), 30);
  t(1);
  t(2);
  t(3);
  await new Promise((r) => setTimeout(r, 70));
  return out;
  ```

  Expected: `[1,3]`

- **Handles alternate/edge case**

  ```js
  const out = [];
  const t = throttleTrailing((x) => out.push(x), 20);
  t('a');
  return out;
  ```

  Expected: `["a"]`

- **Handles minimal/empty case**

  ```js
  const out = [];
  const t = throttleTrailing((x) => out.push(x), 20);
  t(5);
  await new Promise((r) => setTimeout(r, 45));
  t(6);
  return out;
  ```

  Expected: `[5,6]`

**Hinglish:** Gate busy par latest args overwrite; timer tick queued call run kar sakta hai and gate next interval extend. Idle par release.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
