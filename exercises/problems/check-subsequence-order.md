# Check Subsequence Order

**Level:** Beginner · **Topics:** Two Pointers, Strings

## Task

Return true if `s` is a subsequence of `t`. Implement `isSubsequence(s, t)` and export `{ isSubsequence }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-subsequence-order.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-subsequence-order starter` from the repository root.
4. Review the [sample solution](../solution/check-subsequence-order.cjs) and compare approaches.

## Solution explained

**English:** Advance subsequence pointer only when a matching character is encountered in the larger string.

## Example

```js
[isSubsequence('abc', 'ahbgdc'), isSubsequence('axc', 'ahbgdc')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isSubsequence(s, t) {
  let i = 0,
    j = 0;
  while (i < s.length && j < t.length) {
    if (s[i] === t[j]) i++;
    j++;
  }
  return i === s.length;
}

module.exports = { isSubsequence };
```

## Fixture contract

- **Standard example case**

  ```js
  return [isSubsequence('abc', 'ahbgdc'), isSubsequence('axc', 'ahbgdc')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isSubsequence('', 'abc');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isSubsequence('a', '');
  ```

  Expected: `false`

**Hinglish:** Main string scan, desired next char match toh pointer++. All target chars order mein mile toh true.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
