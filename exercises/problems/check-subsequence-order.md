# Check Subsequence Order

**Level:** Beginner · **Topics:** Two Pointers, Strings

## Task

Return true if `s` is a subsequence of `t`. Implement `isSubsequence(s, t)` and export `{ isSubsequence }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[isSubsequence('abc','ahbgdc'), isSubsequence('axc','ahbgdc')];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/check-subsequence-order.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-subsequence-order starter` from the repository root.
4. Review the [sample solution](../solution/check-subsequence-order.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [isSubsequence('abc','ahbgdc'), isSubsequence('axc','ahbgdc')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isSubsequence('','abc');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isSubsequence('a','');
  ```

  Expected: `false`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
