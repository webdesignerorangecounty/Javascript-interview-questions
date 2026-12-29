# Shortest Subarray Matching Array Degree

**Level:** Intermediate · **Topics:** Hashing, Arrays

## Task

Find shortest contiguous subarray sharing maximum frequency degree of `nums`. Implement `findShortestSubArray(nums)` and export `{ findShortestSubArray }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/shortest-subarray-matching-array-degree.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs shortest-subarray-matching-array-degree starter` from the repository root.
4. Review the [sample solution](../solution/shortest-subarray-matching-array-degree.cjs) and compare approaches.

## Solution explained

**English:** Track first/last positions and occurrence count per value; choose smallest span among max-frequency values.

## Example

```js
findShortestSubArray([1, 2, 2, 3, 1]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function findShortestSubArray(nums) {
  const cnt = new Map(),
    first = new Map();
  let deg = 0,
    best = 0;
  nums.forEach((n, i) => {
    if (!first.has(n)) first.set(n, i);
    const c = (cnt.get(n) || 0) + 1;
    cnt.set(n, c);
    if (c > deg) {
      deg = c;
      best = i - first.get(n) + 1;
    } else if (c === deg) best = Math.min(best, i - first.get(n) + 1);
  });
  return best;
}

module.exports = { findShortestSubArray };
```

## Fixture contract

- **Standard example case**

  ```js
  return findShortestSubArray([1, 2, 2, 3, 1]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findShortestSubArray([1, 2, 2, 3, 1, 4, 2]);
  ```

  Expected: `6`

- **Edge/boundary case**

  ```js
  return findShortestSubArray([5]);
  ```

  Expected: `1`

**Hinglish:** Degree highest frequency. Same degree wale each value ke first-last span min select, shortest subarray ka length.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
