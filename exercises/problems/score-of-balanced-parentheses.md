# Score of Balanced Parentheses

**Level:** Intermediate · **Topics:** Stacks, Strings

## Task

`()`=1, `AB`=A+B, `(A)`=2*A. Compute total score. Implement `scoreOfParentheses(s)` and export `{ scoreOfParentheses }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/score-of-balanced-parentheses.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs score-of-balanced-parentheses starter` from the repository root.
4. Review the [sample solution](../solution/score-of-balanced-parentheses.cjs) and compare approaches.

## Solution explained

**English:** Evaluate matched parenthesis score where empty pair scores one and nesting doubles inner score.

## Example

```js
[
  scoreOfParentheses('()'),
  scoreOfParentheses('(())'),
  scoreOfParentheses('(()(()))'),
];
```

Expected output:

```text
[1,2,6]
```

## Full sample solution

```js
function scoreOfParentheses(s) {
  const st = [0];
  for (const c of s) {
    if (c === '(') st.push(0);
    else {
      const v = st.pop();
      st[st.length - 1] += Math.max(2 * v, 1);
    }
  }
  return st[0];
}

module.exports = { scoreOfParentheses };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    scoreOfParentheses('()'),
    scoreOfParentheses('(())'),
    scoreOfParentheses('(()(()))'),
  ];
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

**Hinglish:** () ka score 1 hai, adjacent pair scores add hote hain; nesting (A) score double karti hai. Balanced input assumption.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
