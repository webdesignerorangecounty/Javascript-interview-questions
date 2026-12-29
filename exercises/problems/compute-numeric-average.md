# Compute Numeric Average

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Implement `average(arr)` and export `{ average }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/compute-numeric-average.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs compute-numeric-average starter` from the repository root.
4. Review the [sample solution](../solution/compute-numeric-average.cjs) and compare approaches.

## Solution explained

**English:** Sum values and divide by length; empty input follows zero contract.

## Example

```js
average([10, 20, 30]);
```

Expected output:

```text
20
```

## Full sample solution

```js
function average(arr) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

module.exports = { average };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return average([10, 20, 30]);
  ```

  Expected: `20`

- **Handles alternate/edge case**

  ```js
  return average([]);
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  return average([5]);
  ```

  Expected: `5`

**Hinglish:** Reduce se sum nikalo aur array length se divide karo. Empty array par zero return karo taaki division by zero na ho.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
