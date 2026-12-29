# Valid Parentheses

**Level:** Beginner · **Topics:** Stacks, Strings

## Task

Determine if `()[]{}` brackets close in valid nested order. Implement `isValidBrackets(s)` and export `{ isValidBrackets }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
isValidBrackets('()[]{}');
```
Expected output:

```text
true
```

## Start

1. Open [starter code](../starter/valid-parentheses.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs valid-parentheses starter` from the repository root.
4. Review the [sample solution](../solution/valid-parentheses.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return isValidBrackets('()[]{}');
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return isValidBrackets('(]');
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isValidBrackets('{[]}');
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
