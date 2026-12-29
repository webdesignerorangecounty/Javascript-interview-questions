# Count Target Value Occurrences

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `countVal(arr, target)` and export `{ countVal }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/count-target-value-occurrences.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-target-value-occurrences starter` from the repository root.
4. Review the [sample solution](../solution/count-target-value-occurrences.cjs) and compare approaches.

## Solution explained

**English:** Count array values strictly matching the target.

## Example

```js
countVal([1, 2, 2, 3, 2], 2);
```

Expected output:

```text
3
```

## Full sample solution

```js
function countVal(arr, target) {
  return arr.reduce((c, x) => c + (Object.is(x, target) ? 1 : 0), 0);
}

module.exports = { countVal };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return countVal([1, 2, 2, 3, 2], 2);
  ```

  Expected: `3`

- **Handles alternate/edge case**

  ```js
  return countVal([NaN, 1, NaN], NaN);
  ```

  Expected: `2`

- **Handles minimal/empty case**

  ```js
  return countVal([], 1);
  ```

  Expected: `0`

**Hinglish:** Every occurrence scan karke value===target par counter increment; nonmatches ignore.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
