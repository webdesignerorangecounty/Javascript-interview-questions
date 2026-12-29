# Implement Pub/Sub EventEmitter

**Level:** Intermediate · **Topics:** Design Patterns, Node.js

## Task

Implement `createEmitter()` returning `{ on, off, once, emit }` to subscribe, unsubscribe, emit arguments to listeners, and run `once` listeners only once.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Do not use external libraries

## Example

```js
const em = createEmitter(); const out = []; const fn = (v) => out.push(v); em.on('msg', fn); em.emit('msg', 1); em.off('msg', fn); em.emit('msg', 2); return out;
```
Expected output:

```text
[1]
```

## Start

1. Open [starter code](../starter/implement-pub-sub-eventemitter.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-pub-sub-eventemitter starter` from the repository root.
4. Review the [sample solution](../solution/implement-pub-sub-eventemitter.cjs) and compare approaches.

## Fixture contract

- **Triggers subscribers and supports `off`**

  ```js
  const em = createEmitter(); const out = []; const fn = (v) => out.push(v); em.on('msg', fn); em.emit('msg', 1); em.off('msg', fn); em.emit('msg', 2); return out;
  ```

  Expected: `[1]`

- **Runs `once` listener only once**

  ```js
  const em = createEmitter(); let c = 0; em.once('ping', (x) => { c += x; }); em.emit('ping', 5); em.emit('ping', 10); return c;
  ```

  Expected: `5`

- **Handles unknown events without crashing**

  ```js
  const em = createEmitter(); em.emit('none', 1); return true;
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
