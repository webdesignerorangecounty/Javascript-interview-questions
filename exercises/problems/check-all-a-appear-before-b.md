# Check All 'a' Appear Before 'b'

**Level:** Beginner · **Topics:** Strings

## Task

Return true if every `'a'` comes before every `'b'` in string. Implement `checkABeforeB(s)` and export `{ checkABeforeB }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-all-a-appear-before-b.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-all-a-appear-before-b starter` from the repository root.
4. Review the [sample solution](../solution/check-all-a-appear-before-b.cjs) and compare approaches.

## Solution explained

**English:** For strings consisting only of a and b, reject any adjacent ba transition.

## Example

```js
[checkABeforeB('aaabbb'), checkABeforeB('abab')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function checkABeforeB(s) {
  return !s.includes('ba');
}

module.exports = { checkABeforeB };
```

## Fixture contract

- **Standard example case**

  ```js
  return [checkABeforeB('aaabbb'), checkABeforeB('abab')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return checkABeforeB('bbb');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return checkABeforeB('a');
  ```

  Expected: `true`

**Hinglish:** Agar 'ba' substring hai toh b ke baad a aaya, order invalid. Sirf a/b input mein ba absent means all a before b.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
