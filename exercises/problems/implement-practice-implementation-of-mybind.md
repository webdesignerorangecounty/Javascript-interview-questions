# Implement Practice implementation of myBind

**Level:** Intermediate · **Topics:** Functions, This

## Task

Implement `myBind(fn, ctx, ...preset)` returning a context-bound function. Implement `myBind(fn, ctx, ...preset)` and export `{ myBind }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-practice-implementation-of-mybind.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-practice-implementation-of-mybind starter` from the repository root.
4. Review the [sample solution](../solution/implement-practice-implementation-of-mybind.cjs) and compare approaches.

## Solution explained

**English:** Return a wrapper applying the original function with fixed receiver and preset arguments.

## Example

```js
const f = myBind(
  function (a, b) {
    return this.x + a + b;
  },
  { x: 10 },
  5
);
return f(3);
```

Expected output:

```text
18
```

## Full sample solution

```js
function myBind(fn, ctx, ...preset) {
  return (...later) => fn.apply(ctx, [...preset, ...later]);
}

module.exports = { myBind };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const f = myBind(
    function (a, b) {
      return this.x + a + b;
    },
    { x: 10 },
    5
  );
  return f(3);
  ```

  Expected: `18`

- **Handles alternate/edge case**

  ```js
  const g = myBind(
    function () {
      return this.v;
    },
    { v: 'ok' }
  );
  return g();
  ```

  Expected: `"ok"`

- **Handles minimal/empty case**

  ```js
  const h = myBind((a, b) => a * b, null, 4);
  return h(6);
  ```

  Expected: `24`

**Hinglish:** Closure context aur starting args capture karta hai; later args append karke fn.apply. Native bind constructor compatibility claim nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
