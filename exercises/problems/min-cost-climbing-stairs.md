# Min Cost Climbing Stairs

**Level:** Beginner · **Topics:** Dynamic Programming

## Task

Compute minimum cost to reach top of stair array starting at index 0 or 1. Implement `minCostClimbingStairs(cost)` and export `{ minCostClimbingStairs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/min-cost-climbing-stairs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs min-cost-climbing-stairs starter` from the repository root.
4. Review the [sample solution](../solution/min-cost-climbing-stairs.cjs) and compare approaches.

## Solution explained

**English:** For each stair endpoint, choose the cheaper arrival from previous one or two paid stairs.

## Example

```js
minCostClimbingStairs([10, 15, 20]);
```

Expected output:

```text
15
```

## Full sample solution

```js
function minCostClimbingStairs(cost) {
  let a = 0,
    b = 0;
  for (let i = 2; i <= cost.length; i++) {
    const c = Math.min(b + cost[i - 1], a + cost[i - 2]);
    a = b;
    b = c;
  }
  return b;
}

module.exports = { minCostClimbingStairs };
```

## Fixture contract

- **Standard example case**

  ```js
  return minCostClimbingStairs([10, 15, 20]);
  ```

  Expected: `15`

- **Alternate test case**

  ```js
  return minCostClimbingStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]);
  ```

  Expected: `6`

- **Edge/boundary case**

  ```js
  return minCostClimbingStairs([5, 10]);
  ```

  Expected: `5`

**Hinglish:** DP mein cost to reach step previous two path costs plus respective step fee ka min. Top tak min cost.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
