# Minimum Intervals to Erase

**Level:** Intermediate · **Topics:** Intervals, Greedy

## Task

Return minimum number of intervals to remove so rest do not overlap. Implement `eraseOverlap(intervals)` and export `{ eraseOverlap }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
eraseOverlap([[1,2],[2,3],[3,4],[1,3]]);
```
Expected output:

```text
1
```

## Start

1. Open [starter code](../starter/minimum-intervals-to-erase.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-intervals-to-erase starter` from the repository root.
4. Review the [sample solution](../solution/minimum-intervals-to-erase.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return eraseOverlap([[1,2],[2,3],[3,4],[1,3]]);
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return eraseOverlap([[1,2],[1,2],[1,2]]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return eraseOverlap([[1,2],[2,3]]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
