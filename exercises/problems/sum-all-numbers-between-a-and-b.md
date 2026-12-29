# Sum All Numbers Between A and B

**Level:** Beginner · **Topics:** Math

## Task

Implement `sumBetween(a, b)` and export `{ sumBetween }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/sum-all-numbers-between-a-and-b.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sum-all-numbers-between-a-and-b starter` from the repository root.
4. Review the [sample solution](../solution/sum-all-numbers-between-a-and-b.cjs) and compare approaches.

## Solution explained

**English:** Normalize endpoints and use arithmetic-series formula for inclusive integer range.

## Example

```js
[sumBetween(1, 5), sumBetween(5, 1)];
```

Expected output:

```text
[15,15]
```

## Full sample solution

```js
function sumBetween(a, b) {
  const lo = Math.min(a, b),
    hi = Math.max(a, b);
  return ((hi - lo + 1) * (lo + hi)) / 2;
}

module.exports = { sumBetween };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [sumBetween(1, 5), sumBetween(5, 1)];
  ```

  Expected: `[15,15]`

- **Handles alternate/edge case**

  ```js
  return sumBetween(-2, 2);
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  return sumBetween(4, 4);
  ```

  Expected: `4`

**Hinglish:** lo=min aur hi=max, count=hi-lo+1. Sum count*(lo+hi)/2 without loop.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
