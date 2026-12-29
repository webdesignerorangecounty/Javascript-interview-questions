# Memoize Concurrent Async Promises

**Level:** Advanced · **Topics:** Promises, Caching

## Task

Implement `memoizeAsync(fn)` and export `{ memoizeAsync }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/memoize-concurrent-async-promises.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs memoize-concurrent-async-promises starter` from the repository root.
4. Review the [sample solution](../solution/memoize-concurrent-async-promises.cjs) and compare approaches.

## Solution explained

**English:** Cache in-flight promises keyed by serialized arguments and remove rejected entries for retry.

## Example

```js
let c = 0;
const m = memoizeAsync(async (x) => {
  c++;
  return x * 2;
});
const res = await Promise.all([m(5), m(5)]);
return [...res, c];
```

Expected output:

```text
[10,10,1]
```

## Full sample solution

```js
function memoizeAsync(fn) {
  const cache = new Map();
  return (...args) => {
    const k = JSON.stringify(args);
    if (!cache.has(k)) {
      const p = Promise.resolve()
        .then(() => fn(...args))
        .catch((e) => {
          cache.delete(k);
          throw e;
        });
      cache.set(k, p);
    }
    return cache.get(k);
  };
}

module.exports = { memoizeAsync };
```

## Fixture contract

- **Handles standard input case**

  ```js
  let c = 0;
  const m = memoizeAsync(async (x) => {
    c++;
    return x * 2;
  });
  const res = await Promise.all([m(5), m(5)]);
  return [...res, c];
  ```

  Expected: `[10,10,1]`

- **Handles alternate/edge case**

  ```js
  let c = 0;
  const m = memoizeAsync(async () => {
    c++;
    if (c === 1) throw 'err';
    return 'ok';
  });
  try {
    await m();
  } catch {}
  return await m();
  ```

  Expected: `"ok"`

- **Handles minimal/empty case**

  ```js
  const m = memoizeAsync(async (x) => x);
  return await m('hi');
  ```

  Expected: `"hi"`

**Hinglish:** Concurrent same args same promise share karte hain; failure par cache delete so future retry possible.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
