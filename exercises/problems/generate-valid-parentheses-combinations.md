# Generate Valid Parentheses Combinations

**Level:** Intermediate · **Topics:** Backtracking, Recursion

## Task

Generate all well-formed combinations of `n` pairs of parentheses. Implement `generateParenthesis(n)` and export `{ generateParenthesis }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
generateParenthesis(2);
```
Expected output:

```text
["(())","()()"]
```

## Start

1. Open [starter code](../starter/generate-valid-parentheses-combinations.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs generate-valid-parentheses-combinations starter` from the repository root.
4. Review the [sample solution](../solution/generate-valid-parentheses-combinations.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return generateParenthesis(2);
  ```

  Expected: `["(())","()()"]`

- **Alternate test case**

  ```js
  return generateParenthesis(1);
  ```

  Expected: `["()"]`

- **Edge/boundary case**

  ```js
  return generateParenthesis(3).length;
  ```

  Expected: `5`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
