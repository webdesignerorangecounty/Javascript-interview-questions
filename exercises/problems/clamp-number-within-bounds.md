# Clamp Number Within Bounds

**Level:** Beginner · **Topics:** Math

## Task

Clamp a number inside inclusive `[min, max]` bounds. Implement `clamp(n, min, max)` and export `{ clamp }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/clamp-number-within-bounds.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs clamp-number-within-bounds starter` from the repository root.
4. Review the [sample solution](../solution/clamp-number-within-bounds.cjs) and compare approaches.

## Solution explained

**English:** Clamp from below with max and above with min.

## Example

```js
[clamp(15, 0, 10), clamp(-5, 0, 10), clamp(6, 0, 10)];
```

Expected output:

```text
[10,0,6]
```

## Full sample solution

```js
function clamp(n, min, max) {
  return Math.min(Math.max(n, min), max);
}

module.exports = { clamp };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [clamp(15, 0, 10), clamp(-5, 0, 10), clamp(6, 0, 10)];
  ```

  Expected: `[10,0,6]`

- **Handles alternate/edge case**

  ```js
  return clamp(5, 5, 5);
  ```

  Expected: `5`

- **Handles minimal/empty case**

  ```js
  return clamp(-2, -10, -5);
  ```

  Expected: `-5`

**Hinglish:** Math.max(n,min) lower bound ensure, Math.min(...,max) upper bound cap karta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
