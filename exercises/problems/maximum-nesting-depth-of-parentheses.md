# Maximum Nesting Depth of Parentheses

**Level:** Beginner · **Topics:** Stacks, Strings

## Task

Find max nesting parenthesis depth inside balanced string. Implement `maxDepthParens(s)` and export `{ maxDepthParens }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-nesting-depth-of-parentheses.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-nesting-depth-of-parentheses starter` from the repository root.
4. Review the [sample solution](../solution/maximum-nesting-depth-of-parentheses.cjs) and compare approaches.

## Solution explained

**English:** Increase depth on opening parenthesis, decrease on closing, retain deepest count.

## Example

```js
maxDepthParens('(1+(2*3)+((8)/4))+1');
```

Expected output:

```text
3
```

## Full sample solution

```js
function maxDepthParens(s) {
  let d = 0,
    best = 0;
  for (const c of s) {
    if (c === '(') {
      d++;
      best = Math.max(best, d);
    } else if (c === ')') d--;
  }
  return best;
}

module.exports = { maxDepthParens };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxDepthParens('(1+(2*3)+((8)/4))+1');
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return maxDepthParens('(1)+((2))+(((3)))');
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return maxDepthParens('abc');
  ```

  Expected: `0`

**Hinglish:** Opening bracket '(' par depth+1, ')' par depth-1. Maximum depth track karo; valid syntax assumption separately defined hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
