# Evaluate Reverse Polish Notation

**Level:** Intermediate · **Topics:** Stacks, Math

## Task

Evaluate postfix arithmetic expression tokens array. Implement `evalRPN(tokens)` and export `{ evalRPN }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
evalRPN(['2','1','+','3','*']);
```
Expected output:

```text
9
```

## Start

1. Open [starter code](../starter/evaluate-reverse-polish-notation.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs evaluate-reverse-polish-notation starter` from the repository root.
4. Review the [sample solution](../solution/evaluate-reverse-polish-notation.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return evalRPN(['2','1','+','3','*']);
  ```

  Expected: `9`

- **Alternate test case**

  ```js
  return evalRPN(['4','13','5','/','+']);
  ```

  Expected: `6`

- **Edge/boundary case**

  ```js
  return evalRPN(['10']);
  ```

  Expected: `10`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
