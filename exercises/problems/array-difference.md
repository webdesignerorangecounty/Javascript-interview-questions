# Array Difference

**Level:** Beginner · **Topics:** Arrays, Set

## Task

Return values from array A not present in array B. Implement `difference(a, b)` and export `{ difference }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/array-difference.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs array-difference starter` from the repository root.
4. Review the [sample solution](../solution/array-difference.cjs) and compare approaches.

## Solution explained

**English:** Filter the first array against a membership Set of the second.

## Example

```js
difference([1, 2, 3, 4], [2, 4]);
```

Expected output:

```text
[1,3]
```

## Full sample solution

```js
function difference(a, b) {
  const setB = new Set(b);
  return a.filter((x) => !setB.has(x));
}

module.exports = { difference };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return difference([1, 2, 3, 4], [2, 4]);
  ```

  Expected: `[1,3]`

- **Handles alternate/edge case**

  ```js
  return difference([1, 2], [1, 2]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return difference([5], []);
  ```

  Expected: `[5]`

**Hinglish:** B ka Set banao aur A mein jo B mein nahi unhe retain karo; A ke remaining duplicates preserve.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
