# Largest Perimeter Triangle

**Level:** Beginner · **Topics:** Greedy, Sorting

## Task

Return largest valid triangle perimeter from 3 side lengths, or 0. Implement `largestPerimeter(nums)` and export `{ largestPerimeter }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[largestPerimeter([2,1,2]), largestPerimeter([1,2,1,10])];
```
Expected output:

```text
[5,0]
```

## Start

1. Open [starter code](../starter/largest-perimeter-triangle.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs largest-perimeter-triangle starter` from the repository root.
4. Review the [sample solution](../solution/largest-perimeter-triangle.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [largestPerimeter([2,1,2]), largestPerimeter([1,2,1,10])];
  ```

  Expected: `[5,0]`

- **Alternate test case**

  ```js
  return largestPerimeter([3,6,2,3]);
  ```

  Expected: `8`

- **Edge/boundary case**

  ```js
  return largestPerimeter([1,1,2]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
