# Implement Pub/Sub EventEmitter

**Level:** Intermediate · **Topics:** Design Patterns, Node.js

## Task

Implement `createEmitter()` returning `{ on, off, once, emit }` to subscribe, unsubscribe, emit arguments to listeners, and run `once` listeners only once.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Do not use external libraries

## Start

1. Open [starter code](../starter/implement-pub-sub-eventemitter.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-pub-sub-eventemitter starter` from the repository root.
4. Review the [sample solution](../solution/implement-pub-sub-eventemitter.cjs) and compare approaches.

## Solution explained

**English:** Map event names to listener sets; snapshot on emit and unregister once-listeners before running.

## Example

```js
const em = createEmitter();
const out = [];
const fn = (v) => out.push(v);
em.on('msg', fn);
em.emit('msg', 1);
em.off('msg', fn);
em.emit('msg', 2);
return out;
```

Expected output:

```text
[1]
```

## Full sample solution

```js
function createEmitter() {
  const map = new Map();
  function on(event, cb) {
    if (!map.has(event)) map.set(event, new Set());
    map.get(event).add(cb);
    return () => off(event, cb);
  }
  function off(event, cb) {
    map.get(event)?.delete(cb);
  }
  function once(event, cb) {
    const wrapper = (...args) => {
      off(event, wrapper);
      cb(...args);
    };
    on(event, wrapper);
  }
  function emit(event, ...args) {
    const listeners = Array.from(map.get(event) || []);
    listeners.forEach((cb) => cb(...args));
  }
  return { on, off, once, emit };
}
module.exports = { createEmitter };
```

## Fixture contract

- **Triggers subscribers and supports `off`**

  ```js
  const em = createEmitter();
  const out = [];
  const fn = (v) => out.push(v);
  em.on('msg', fn);
  em.emit('msg', 1);
  em.off('msg', fn);
  em.emit('msg', 2);
  return out;
  ```

  Expected: `[1]`

- **Runs `once` listener only once**

  ```js
  const em = createEmitter();
  let c = 0;
  em.once('ping', (x) => {
    c += x;
  });
  em.emit('ping', 5);
  em.emit('ping', 10);
  return c;
  ```

  Expected: `5`

- **Handles unknown events without crashing**

  ```js
  const em = createEmitter();
  em.emit('none', 1);
  return true;
  ```

  Expected: `true`

**Hinglish:** Event ke hisab se callback Set rakho; emit snapshot call karta hai. once callback apne aap remove hota hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
