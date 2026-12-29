# Daily Temperatures Wait Days

**Level:** Intermediate · **Topics:** Stacks, Arrays

## Task

For each day, compute days until a warmer temperature. Implement `dailyTemperatures(temps)` and export `{ dailyTemperatures }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
dailyTemperatures([73,74,75,71,69,72,76,73]);
```
Expected output:

```text
[1,1,4,2,1,1,0,0]
```

## Start

1. Open [starter code](../starter/daily-temperatures-wait-days.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs daily-temperatures-wait-days starter` from the repository root.
4. Review the [sample solution](../solution/daily-temperatures-wait-days.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return dailyTemperatures([73,74,75,71,69,72,76,73]);
  ```

  Expected: `[1,1,4,2,1,1,0,0]`

- **Alternate test case**

  ```js
  return dailyTemperatures([30,40,50]);
  ```

  Expected: `[1,1,0]`

- **Edge/boundary case**

  ```js
  return dailyTemperatures([30]);
  ```

  Expected: `[0]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
