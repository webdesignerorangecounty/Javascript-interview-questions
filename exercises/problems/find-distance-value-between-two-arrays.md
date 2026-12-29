# Find Distance Value Between Two Arrays

**Level:** Beginner · **Topics:** Arrays, Sorting

## Task

Count elements `x` in `a` where no `y` in `b` satisfies `|x - y| <= d`. Implement `findTheDistanceValue(a, b, d)` and export `{ findTheDistanceValue }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-distance-value-between-two-arrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-distance-value-between-two-arrays starter` from the repository root.
4. Review the [sample solution](../solution/find-distance-value-between-two-arrays.cjs) and compare approaches.

## Solution explained

**English:** For each value in first array, ensure all second-array distances exceed d, then count successes.

## Example

```js
findTheDistanceValue([4, 5, 8], [10, 9, 1, 8], 2);
```

Expected output:

```text
2
```

## Full sample solution

```js
function findTheDistanceValue(a, b, d) {
  return a.filter((x) => b.every((y) => Math.abs(x - y) > d)).length;
}

module.exports = { findTheDistanceValue };
```

## Fixture contract

- **Standard example case**

  ```js
  return findTheDistanceValue([4, 5, 8], [10, 9, 1, 8], 2);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findTheDistanceValue([1, 4, 2, 3], [-4, -3, 6, 10, 20, 30], 3);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return findTheDistanceValue([], [1], 1);
  ```

  Expected: `0`

**Hinglish:** Every x in A ke liye abs(x-y)>d for all B. Ek close y milte hi x exclude.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
