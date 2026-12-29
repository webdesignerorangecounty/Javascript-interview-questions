# Partition Array by Predicate

**Level:** Beginner · **Topics:** Arrays, Higher Order Functions

## Task

Split array into `[truthyItems, falsyItems]` using a predicate. Implement `partition(arr, pred)` and export `{ partition }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/partition-array-by-predicate.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs partition-array-by-predicate starter` from the repository root.
4. Review the [sample solution](../solution/partition-array-by-predicate.cjs) and compare approaches.

## Solution explained

**English:** Evaluate each element once and append to pass or fail array in order.

## Example

```js
partition([1, 2, 3, 4], (x) => x % 2 === 0);
```

Expected output:

```text
[[2,4],[1,3]]
```

## Full sample solution

```js
function partition(arr, pred) {
  const pass = [],
    fail = [];
  for (const x of arr) (pred(x) ? pass : fail).push(x);
  return [pass, fail];
}

module.exports = { partition };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return partition([1, 2, 3, 4], (x) => x % 2 === 0);
  ```

  Expected: `[[2,4],[1,3]]`

- **Handles alternate/edge case**

  ```js
  return partition([], () => true);
  ```

  Expected: `[[],[]]`

- **Handles minimal/empty case**

  ```js
  return partition([5, 6], (x) => x > 10);
  ```

  Expected: `[[],[5,6]]`

**Hinglish:** Har element ka predicate check karo; true ho toh first bucket mein, false toh second. Dono mein original relative order same rahega.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
