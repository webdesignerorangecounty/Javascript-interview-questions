# Mini Dependency Injection Container

**Level:** Intermediate · **Topics:** Design Patterns, Architecture

## Task

Implement `createContainer()` and export `{ createContainer }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/mini-dependency-injection-container.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs mini-dependency-injection-container starter` from the repository root.
4. Review the [sample solution](../solution/mini-dependency-injection-container.cjs) and compare approaches.

## Solution explained

**English:** Register factories in a Map and lazily cache their resolved instances.

## Example

```js
const c = createContainer();
c.register('db', () => ({ ok: true }));
c.register('svc', (r) => ({ db: r.resolve('db') }));
return c.resolve('svc').db.ok;
```

Expected output:

```text
true
```

## Full sample solution

```js
function createContainer() {
  const regs = new Map(),
    inst = new Map();
  return {
    register: (k, fn) => regs.set(k, fn),
    resolve(k) {
      if (!inst.has(k)) {
        const fn = regs.get(k);
        if (!fn) throw new Error('Missing ' + k);
        inst.set(k, fn(this));
      }
      return inst.get(k);
    },
  };
}

module.exports = { createContainer };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const c = createContainer();
  c.register('db', () => ({ ok: true }));
  c.register('svc', (r) => ({ db: r.resolve('db') }));
  return c.resolve('svc').db.ok;
  ```

  Expected: `true`

- **Handles alternate/edge case**

  ```js
  const c = createContainer();
  try {
    c.resolve('x');
    return false;
  } catch {
    return true;
  }
  ```

  Expected: `true`

- **Handles minimal/empty case**

  ```js
  const c = createContainer();
  let count = 0;
  c.register('s', () => ({ id: ++count }));
  return c.resolve('s').id === c.resolve('s').id;
  ```

  Expected: `true`

**Hinglish:** resolve key missing instance par registered factory run, result cache. Missing registration error; singleton-style simplified container.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
