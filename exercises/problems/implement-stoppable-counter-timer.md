# Implement Stoppable Counter Timer

**Level:** Intermediate · **Topics:** Timers, Closures

## Task

Implement `startTick(limit, ms)` and export `{ startTick }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-stoppable-counter-timer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-stoppable-counter-timer starter` from the repository root.
4. Review the [sample solution](../solution/implement-stoppable-counter-timer.cjs) and compare approaches.

## Solution explained

**English:** Start an interval that accumulates tick numbers and clears itself at the requested limit.

## Example

```js
startTick(3, 10);
```

Expected output:

```text
[1,2,3]
```

## Full sample solution

```js
async function startTick(limit, ms) {
  return new Promise((resolve) => {
    const ticks = [];
    const id = setInterval(() => {
      ticks.push(ticks.length + 1);
      if (ticks.length >= limit) {
        clearInterval(id);
        resolve(ticks);
      }
    }, ms);
  });
}

module.exports = { startTick };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await startTick(3, 10);
  ```

  Expected: `[1,2,3]`

- **Handles alternate/edge case**

  ```js
  return await startTick(1, 5);
  ```

  Expected: `[1]`

- **Handles minimal/empty case**

  ```js
  return await startTick(2, 5);
  ```

  Expected: `[1,2]`

**Hinglish:** Timer har tick number push karta hai, count limit reach par clearInterval aur promise resolve result list.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
