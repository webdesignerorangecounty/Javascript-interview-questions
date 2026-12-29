# Compute Weighted Average Value

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Compute weighted average `sum(v * w) / sum(w)` rounded to 2 decimals. Implement `weightedAvg(items)` and export `{ weightedAvg }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Example

```js
weightedAvg([{v:10,w:1},{v:20,w:3}]);
```
Expected output:

```text
17.5
```

## Start

1. Open [starter code](../starter/compute-weighted-average-value.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs compute-weighted-average-value starter` from the repository root.
4. Review the [sample solution](../solution/compute-weighted-average-value.cjs) and compare approaches.

## Fixture contract

- **Handles standard input**

  ```js
  return weightedAvg([{v:10,w:1},{v:20,w:3}]);
  ```

  Expected: `17.5`

- **Handles alternate/edge case**

  ```js
  return weightedAvg([]);
  ```

  Expected: `0`

- **Handles boundary case**

  ```js
  return weightedAvg([{v:5,w:2}]);
  ```

  Expected: `5`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
