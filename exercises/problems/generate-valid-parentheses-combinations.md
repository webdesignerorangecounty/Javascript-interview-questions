# Generate Valid Parentheses Combinations

**Level:** Intermediate · **Topics:** Backtracking, Recursion

## Task

Generate all well-formed combinations of `n` pairs of parentheses. Implement `generateParenthesis(n)` and export `{ generateParenthesis }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/generate-valid-parentheses-combinations.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs generate-valid-parentheses-combinations starter` from the repository root.
4. Review the [sample solution](../solution/generate-valid-parentheses-combinations.cjs) and compare approaches.

## Solution explained

**English:** Backtrack with opening and closing counts, allowing closes only when an unmatched opening exists.

## Example

```js
generateParenthesis(2);
```

Expected output:

```text
["(())","()()"]
```

## Full sample solution

```js
function generateParenthesis(n) {
  const out = [];
  function dfs(s, open, close) {
    if (s.length === 2 * n) return out.push(s);
    if (open < n) dfs(s + '(', open + 1, close);
    if (close < open) dfs(s + ')', open, close + 1);
  }
  dfs('', 0, 0);
  return out;
}

module.exports = { generateParenthesis };
```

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

**Hinglish:** Open n tak add; close tab possible jab close<open. Length 2n complete par valid string collect.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
