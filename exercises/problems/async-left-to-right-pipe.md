# Async Left-to-Right Pipe

**Level:** Intermediate · **Topics:** Promises, Functions

## Task

Implement `pipeAsync(...fns)` and export `{ pipeAsync }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/async-left-to-right-pipe.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs async-left-to-right-pipe starter` from the repository root.
4. Review the [sample solution](../solution/async-left-to-right-pipe.cjs) and compare approaches.

## Solution explained

**English:** Pass resolved output from each asynchronous step into the next using await.

## Example

```js
pipeAsync(
  async (x) => x + 2,
  (x) => x * 4
)(3);
```

Expected output:

```text
20
```

## Full sample solution

```js
function pipeAsync(...fns) {
  return async (init) => {
    let acc = init;
    for (const fn of fns) acc = await fn(acc);
    return acc;
  };
}

module.exports = { pipeAsync };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await pipeAsync(
    async (x) => x + 2,
    (x) => x * 4
  )(3);
  ```

  Expected: `20`

- **Handles alternate/edge case**

  ```js
  return await pipeAsync()(99);
  ```

  Expected: `99`

- **Handles minimal/empty case**

  ```js
  return await pipeAsync(async (s) => s + '!')('yo');
  ```

  Expected: `"yo!"`

**Hinglish:** Async pipe har fn(current) ko sequentially await karta hai. Previous step ka resolved result agle step ka input banta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
