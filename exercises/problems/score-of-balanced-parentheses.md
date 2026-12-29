# Score of Balanced Parentheses

**Level:** Intermediate · **Topics:** Stacks, Strings

## Task

`()`=1, `AB`=A+B, `(A)`=2*A. Compute total score. Implement `scoreOfParentheses(s)` and export `{ scoreOfParentheses }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[scoreOfParentheses('()'), scoreOfParentheses('(())'), scoreOfParentheses('(()(()))')];
```
Expected output:

```text
[1,2,6]
```

## Start

1. Open [starter code](../starter/score-of-balanced-parentheses.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs score-of-balanced-parentheses starter` from the repository root.
4. Review the [sample solution](../solution/score-of-balanced-parentheses.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [scoreOfParentheses('()'), scoreOfParentheses('(())'), scoreOfParentheses('(()(()))')];
  ```

  Expected: `[1,2,6]`

- **Alternate test case**

  ```js
  return scoreOfParentheses('()()');
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return scoreOfParentheses('((()))');
  ```

  Expected: `4`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
