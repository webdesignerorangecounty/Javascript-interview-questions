# Climbing Stairs Ways

**Level:** Beginner · **Topics:** Dynamic Programming

## Task

Count distinct ways to reach step `n` taking 1 or 2 steps at a time. Implement `climbStairs(n)` and export `{ climbStairs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/climbing-stairs-ways.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs climbing-stairs-ways starter` from the repository root.
4. Review the [sample solution](../solution/climbing-stairs-ways.cjs) and compare approaches.

## Solution explained

**English:** Compute the number of ways using the previous one-step and two-step totals.

## Example

```js
[climbStairs(2), climbStairs(3), climbStairs(5)];
```

Expected output:

```text
[2,3,8]
```

## Full sample solution

```js
function climbStairs(n) {
  if (n <= 2) return Math.max(0, n);
  let a = 1,
    b = 2;
  for (let i = 3; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

module.exports = { climbStairs };
```

## Fixture contract

- **Standard example case**

  ```js
  return [climbStairs(2), climbStairs(3), climbStairs(5)];
  ```

  Expected: `[2,3,8]`

- **Alternate test case**

  ```js
  return climbStairs(1);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return climbStairs(6);
  ```

  Expected: `13`

**Hinglish:** n tak last move 1 ya 2 step ho sakta hai, so previous two counts add karo. Rolling variables enough.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
