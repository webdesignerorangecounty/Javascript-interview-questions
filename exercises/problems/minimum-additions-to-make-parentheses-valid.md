# Minimum Additions to Make Parentheses Valid

**Level:** Intermediate · **Topics:** Stacks, Greedy

## Task

Count minimum `(` or `)` insertions required to balance parentheses string. Implement `minAddToMakeValid(s)` and export `{ minAddToMakeValid }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[minAddToMakeValid('())'), minAddToMakeValid('((('), minAddToMakeValid('()')];
```
Expected output:

```text
[1,3,0]
```

## Start

1. Open [starter code](../starter/minimum-additions-to-make-parentheses-valid.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-additions-to-make-parentheses-valid starter` from the repository root.
4. Review the [sample solution](../solution/minimum-additions-to-make-parentheses-valid.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [minAddToMakeValid('())'), minAddToMakeValid('((('), minAddToMakeValid('()')];
  ```

  Expected: `[1,3,0]`

- **Alternate test case**

  ```js
  return minAddToMakeValid('()))((');
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return minAddToMakeValid('');
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
