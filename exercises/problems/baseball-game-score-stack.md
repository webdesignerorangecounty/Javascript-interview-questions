# Baseball Game Score Stack

**Level:** Beginner · **Topics:** Stacks

## Task

Simulate score ops (`+` sum prev two, `D` double prev, `C` invalidate prev, number add). Implement `calPoints(ops)` and export `{ calPoints }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
calPoints(['5','2','C','D','+']);
```
Expected output:

```text
30
```

## Start

1. Open [starter code](../starter/baseball-game-score-stack.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs baseball-game-score-stack starter` from the repository root.
4. Review the [sample solution](../solution/baseball-game-score-stack.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return calPoints(['5','2','C','D','+']);
  ```

  Expected: `30`

- **Alternate test case**

  ```js
  return calPoints(['5','-2','4','C','D','9','+','+']);
  ```

  Expected: `27`

- **Edge/boundary case**

  ```js
  return calPoints(['1']);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
