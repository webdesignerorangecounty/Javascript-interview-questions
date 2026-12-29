# Implement Promise Sleep Helper

**Level:** Beginner · **Topics:** Promises, Timers

## Task

Implement `sleep(ms)` and export `{ sleep }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-promise-sleep-helper.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-promise-sleep-helper starter` from the repository root.
4. Review the [sample solution](../solution/implement-promise-sleep-helper.cjs) and compare approaches.

## Solution explained

**English:** Wrap setTimeout in a promise resolving after the given delay.

## Example

```js
const t = Date.now();
const ret = await sleep(20);
return [ret === 20, Date.now() - t >= 15];
```

Expected output:

```text
[true,true]
```

## Full sample solution

```js
async function sleep(ms) {
  return new Promise((r) => setTimeout(() => r(ms), ms));
}

module.exports = { sleep };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const t = Date.now();
  const ret = await sleep(20);
  return [ret === 20, Date.now() - t >= 15];
  ```

  Expected: `[true,true]`

- **Handles alternate/edge case**

  ```js
  return await sleep(0);
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  return await sleep(5);
  ```

  Expected: `5`

**Hinglish:** Promise executor timer set karta hai; await sleep se current async function pause, thread block nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
