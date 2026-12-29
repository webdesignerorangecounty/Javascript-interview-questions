# Iterative Factorial Calculator

**Level:** Beginner · **Topics:** Math

## Task

Implement `factorial(n)` and export `{ factorial }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
[factorial(0), factorial(5)];
```
Expected output:

```text
[1,120]
```

## Start

1. Open [starter code](../starter/iterative-factorial-calculator.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs iterative-factorial-calculator starter` from the repository root.
4. Review the [sample solution](../solution/iterative-factorial-calculator.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return [factorial(0), factorial(5)];
  ```

  Expected: `[1,120]`

- **Handles alternate/edge case**

  ```js
  return factorial(1);
  ```

  Expected: `1`

- **Handles minimal/empty case**

  ```js
  return factorial(6);
  ```

  Expected: `720`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
