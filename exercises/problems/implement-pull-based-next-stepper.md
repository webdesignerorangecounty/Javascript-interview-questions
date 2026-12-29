# Implement Pull-Based Next Stepper

**Level:** Intermediate · **Topics:** Closures, Iterators

## Task

Implement `createStepper(start, end, step = 1)` and export `{ createStepper }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-pull-based-next-stepper.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-pull-based-next-stepper starter` from the repository root.
4. Review the [sample solution](../solution/implement-pull-based-next-stepper.cjs) and compare approaches.

## Solution explained

**English:** Capture current value and return an iterator-like record per call until exclusive end.

## Example

```js
const next = createStepper(0, 4, 2);
return [next(), next(), next()];
```

Expected output:

```text
[{"done":false,"value":0},{"done":false,"value":2},{"done":true,"value":null}]
```

## Full sample solution

```js
function createStepper(start, end, step = 1) {
  let cur = start;
  return () => {
    if (cur >= end) return { done: true, value: null };
    const value = cur;
    cur += step;
    return { done: false, value };
  };
}

module.exports = { createStepper };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const next = createStepper(0, 4, 2);
  return [next(), next(), next()];
  ```

  Expected: `[{"done":false,"value":0},{"done":false,"value":2},{"done":true,"value":null}]`

- **Handles alternate/edge case**

  ```js
  const n = createStepper(5, 5);
  return n();
  ```

  Expected: `{"done":true,"value":null}`

- **Handles minimal/empty case**

  ```js
  const m = createStepper(1, 2);
  return m().value;
  ```

  Expected: `1`

**Hinglish:** Closure cur start se increment step. cur>=end par done true/value null, otherwise current emit. Positive step assumed.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
