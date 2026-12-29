# Compute Weighted Average Value

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Compute weighted average `sum(v * w) / sum(w)` rounded to 2 decimals. Implement `weightedAvg(items)` and export `{ weightedAvg }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Start

1. Open [starter code](../starter/compute-weighted-average-value.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs compute-weighted-average-value starter` from the repository root.
4. Review the [sample solution](../solution/compute-weighted-average-value.cjs) and compare approaches.

## Solution explained

**English:** Compute weighted value sum divided by total weight, returning zero for zero total weight and two-decimal rounding.

## Example

```js
weightedAvg([
  { v: 10, w: 1 },
  { v: 20, w: 3 },
]);
```

Expected output:

```text
17.5
```

## Full sample solution

```js
function weightedAvg(items) {
  const tw = items.reduce((s, x) => s + x.w, 0);
  if (!tw) return 0;
  const sum = items.reduce((s, x) => s + x.v * x.w, 0);
  return Number((sum / tw).toFixed(2));
}

module.exports = { weightedAvg };
```

## Fixture contract

- **Handles standard input**

  ```js
  return weightedAvg([
    { v: 10, w: 1 },
    { v: 20, w: 3 },
  ]);
  ```

  Expected: `17.5`

- **Handles alternate/edge case**

  ```js
  return weightedAvg([]);
  ```

  Expected: `0`

- **Handles boundary case**

  ```js
  return weightedAvg([{ v: 5, w: 2 }]);
  ```

  Expected: `5`

**Hinglish:** Sum(v*w)/sum(w) se weighted measure calculate karo. Total weight zero ho toh zero; otherwise 2 decimal rounding.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
