# Implement Once Wrapper

**Level:** Beginner · **Topics:** Closures, Higher Order Functions

## Task

Write `once(fn)` that calls `fn` at most once and caches its initial return value for all subsequent invocations.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Do not use external libraries

## Start

1. Open [starter code](../starter/implement-once-wrapper.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-once-wrapper starter` from the repository root.
4. Review the [sample solution](../solution/implement-once-wrapper.cjs) and compare approaches.

## Solution explained

**English:** Close over a called flag and saved result; invoke the wrapped function only initially.

## Example

```js
let n = 0;
const init = once((x) => {
  n++;
  return x * 2;
});
return [init(5), init(99), n];
```

Expected output:

```text
[10,10,1]
```

## Full sample solution

```js
function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}
module.exports = { once };
```

## Fixture contract

- **Executes only once and returns cached value**

  ```js
  let n = 0;
  const init = once((x) => {
    n++;
    return x * 2;
  });
  return [init(5), init(99), n];
  ```

  Expected: `[10,10,1]`

- **Preserves `this` context**

  ```js
  const obj = {
    x: 10,
    go: once(function (y) {
      return this.x + y;
    }),
  };
  return [obj.go(5), obj.go(20)];
  ```

  Expected: `[15,15]`

- **Handles undefined return cleanly**

  ```js
  let c = 0;
  const f = once(() => {
    c++;
  });
  f();
  f();
  return c;
  ```

  Expected: `1`

**Hinglish:** Closure flag first call mark karta hai aur result cache hota hai. Baad ke calls original function dobara execute nahi karte.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
