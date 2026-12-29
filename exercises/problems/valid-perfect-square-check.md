# Valid Perfect Square Check

**Level:** Beginner · **Topics:** Binary Search, Math

## Task

Return true if positive integer `num` is a perfect square without `Math.sqrt`. Implement `isPerfectSquare(n)` and export `{ isPerfectSquare }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[isPerfectSquare(16), isPerfectSquare(14)];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/valid-perfect-square-check.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs valid-perfect-square-check starter` from the repository root.
4. Review the [sample solution](../solution/valid-perfect-square-check.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [isPerfectSquare(16), isPerfectSquare(14)];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isPerfectSquare(1);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isPerfectSquare(81);
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
