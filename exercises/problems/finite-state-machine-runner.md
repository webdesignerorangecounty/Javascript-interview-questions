# Finite State Machine Runner

**Level:** Intermediate · **Topics:** Design Patterns, Objects

## Task

Implement `createMachine(config)` and export `{ createMachine }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/finite-state-machine-runner.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs finite-state-machine-runner starter` from the repository root.
4. Review the [sample solution](../solution/finite-state-machine-runner.cjs) and compare approaches.

## Solution explained

**English:** Store current state and lookup an allowed next-state transition for each event.

## Example

```js
const m = createMachine({
  initial: 'idle',
  states: { idle: { on: { FETCH: 'loading' } }, loading: { on: { OK: 'done' } } },
});
return [m.get(), m.send('FETCH'), m.send('NOOP'), m.send('OK')];
```

Expected output:

```text
["idle","loading","loading","done"]
```

## Full sample solution

```js
function createMachine(config) {
  let state = config.initial;
  return {
    get: () => state,
    send: (ev) => {
      const next = config.states[state]?.on?.[ev];
      if (next) state = next;
      return state;
    },
  };
}

module.exports = { createMachine };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const m = createMachine({
    initial: 'idle',
    states: { idle: { on: { FETCH: 'loading' } }, loading: { on: { OK: 'done' } } },
  });
  return [m.get(), m.send('FETCH'), m.send('NOOP'), m.send('OK')];
  ```

  Expected: `["idle","loading","loading","done"]`

- **Handles alternate/edge case**

  ```js
  const m = createMachine({
    initial: 'off',
    states: { off: { on: { TOGGLE: 'on' } }, on: { on: { TOGGLE: 'off' } } },
  });
  return [m.send('TOGGLE'), m.send('TOGGLE')];
  ```

  Expected: `["on","off"]`

- **Handles minimal/empty case**

  ```js
  const m = createMachine({ initial: 'a', states: { a: {} } });
  return m.send('X');
  ```

  Expected: `"a"`

**Hinglish:** Machine initial state closure mein, event send par config[state].on[event] valid ho toh update; unknown event state same.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
