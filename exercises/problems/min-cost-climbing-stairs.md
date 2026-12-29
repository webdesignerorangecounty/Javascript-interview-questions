# Min Cost Climbing Stairs

**Level:** Beginner · **Topics:** Dynamic Programming

## Task

Compute minimum cost to reach top of stair array starting at index 0 or 1. Implement `minCostClimbingStairs(cost)` and export `{ minCostClimbingStairs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
minCostClimbingStairs([10,15,20]);
```
Expected output:

```text
15
```

## Start

1. Open [starter code](../starter/min-cost-climbing-stairs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs min-cost-climbing-stairs starter` from the repository root.
4. Review the [sample solution](../solution/min-cost-climbing-stairs.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return minCostClimbingStairs([10,15,20]);
  ```

  Expected: `15`

- **Alternate test case**

  ```js
  return minCostClimbingStairs([1,100,1,1,1,100,1,1,100,1]);
  ```

  Expected: `6`

- **Edge/boundary case**

  ```js
  return minCostClimbingStairs([5,10]);
  ```

  Expected: `5`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
