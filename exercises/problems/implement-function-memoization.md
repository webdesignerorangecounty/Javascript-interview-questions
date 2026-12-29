# Implement Function Memoization

**Level:** Beginner · **Topics:** Closures, Caching

## Task

Create `memoize(fn)` that caches results based on serialized arguments so repeated calls with identical args return the cached output without re-executing `fn`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Do not use external libraries

## Start

1. Open [starter code](../starter/implement-function-memoization.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-function-memoization starter` from the repository root.
4. Review the [sample solution](../solution/implement-function-memoization.cjs) and compare approaches.

## Solution explained

**English:** Serialize arguments into a Map key and cache computed results for supported input contracts.

## Example

```js
let calls = 0;
const m = memoize((a, b) => {
  calls++;
  return a + b;
});
return [m(2, 3), m(2, 3), m(4, 1), calls];
```

Expected output:

```text
[5,5,5,2]
```

## Full sample solution

```js
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}
module.exports = { memoize };
```

## Fixture contract

- **Avoids recomputation for identical arguments**

  ```js
  let calls = 0;
  const m = memoize((a, b) => {
    calls++;
    return a + b;
  });
  return [m(2, 3), m(2, 3), m(4, 1), calls];
  ```

  Expected: `[5,5,5,2]`

- **Differentiates string vs number keys**

  ```js
  const m = memoize((x) => typeof x);
  return [m(1), m('1')];
  ```

  Expected: `["number","string"]`

- **Caches falsy return values properly**

  ```js
  let calls = 0;
  const m = memoize(() => {
    calls++;
    return 0;
  });
  m();
  m();
  return calls;
  ```

  Expected: `1`

**Hinglish:** Arguments ka JSON key banao, pehle computed result reuse karo. Nonserializable args aur differing receivers ke limitations samjho.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
