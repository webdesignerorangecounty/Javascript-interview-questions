# Longest Common Subsequence (LCS)

**Level:** Intermediate · **Topics:** Dynamic Programming, Strings

## Task

Return length of longest common subsequence between strings `a` and `b`. Implement `lcs(a, b)` and export `{ lcs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
lcs('abcde', 'ace');
```
Expected output:

```text
3
```

## Start

1. Open [starter code](../starter/longest-common-subsequence-lcs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-common-subsequence-lcs starter` from the repository root.
4. Review the [sample solution](../solution/longest-common-subsequence-lcs.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return lcs('abcde', 'ace');
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return lcs('abc', 'def');
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return lcs('', 'a');
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
