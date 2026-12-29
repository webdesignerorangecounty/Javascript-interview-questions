# Minimum Time Visiting All 2D Points

**Level:** Beginner · **Topics:** Math, Arrays

## Task

Using horizontal/vertical/diagonal 1-unit steps, compute min time across points. Implement `minTimeToVisitAllPoints(pts)` and export `{ minTimeToVisitAllPoints }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
minTimeToVisitAllPoints([[1,1],[3,4],[-1,0]]);
```
Expected output:

```text
7
```

## Start

1. Open [starter code](../starter/minimum-time-visiting-all-2d-points.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-time-visiting-all-2d-points starter` from the repository root.
4. Review the [sample solution](../solution/minimum-time-visiting-all-2d-points.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return minTimeToVisitAllPoints([[1,1],[3,4],[-1,0]]);
  ```

  Expected: `7`

- **Alternate test case**

  ```js
  return minTimeToVisitAllPoints([[3,2],[-2,2]]);
  ```

  Expected: `5`

- **Edge/boundary case**

  ```js
  return minTimeToVisitAllPoints([[0,0]]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
