# EventBus Supporting Namespace Prefix

**Level:** Intermediate · **Topics:** Design Patterns, Strings

## Task

Implement `createBus()` and export `{ createBus }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/eventbus-supporting-namespace-prefix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs eventbus-supporting-namespace-prefix starter` from the repository root.
4. Review the [sample solution](../solution/eventbus-supporting-namespace-prefix.cjs) and compare approaches.

## Solution explained

**English:** Store subscriptions and invoke exact or trailing-wildcard prefix matches when emitting events.

## Example

```js
const b = createBus();
const out = [];
b.on('user:*', (e, d) => out.push(e + ':' + d));
b.emit('user:login', 'M');
b.emit('auth:fail', 'x');
return out;
```

Expected output:

```text
["user:login:M"]
```

## Full sample solution

```js
function createBus() {
  const subs = [];
  return {
    on: (p, cb) => subs.push({ p, cb }),
    emit: (ev, data) =>
      subs.forEach((s) => {
        if (s.p === ev || (s.p.endsWith('*') && ev.startsWith(s.p.slice(0, -1))))
          s.cb(ev, data);
      }),
  };
}

module.exports = { createBus };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const b = createBus();
  const out = [];
  b.on('user:*', (e, d) => out.push(e + ':' + d));
  b.emit('user:login', 'M');
  b.emit('auth:fail', 'x');
  return out;
  ```

  Expected: `["user:login:M"]`

- **Handles alternate/edge case**

  ```js
  const b = createBus();
  b.emit('none', 1);
  return true;
  ```

  Expected: `true`

- **Handles minimal/empty case**

  ```js
  const b = createBus();
  let v = 0;
  b.on('ok', (_, x) => {
    v = x;
  });
  b.emit('ok', 9);
  return v;
  ```

  Expected: `9`

**Hinglish:** Event name exact match ya prefix ending '*' ho toh callback deliver. Simple prefix matching, arbitrary glob support nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
