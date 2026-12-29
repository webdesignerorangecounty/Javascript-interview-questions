# Check Isomorphic Strings

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Return true if characters in `s` map one-to-one preserving order to `t`. Implement `isIsomorphic(s, t)` and export `{ isIsomorphic }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-isomorphic-strings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-isomorphic-strings starter` from the repository root.
4. Review the [sample solution](../solution/check-isomorphic-strings.cjs) and compare approaches.

## Solution explained

**English:** Maintain character maps in both directions to ensure a one-to-one mapping between strings.

## Example

```js
[isIsomorphic('egg', 'add'), isIsomorphic('foo', 'bar')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  const m1 = new Map(),
    m2 = new Map();
  for (let i = 0; i < s.length; i++) {
    if (m1.get(s[i]) !== m2.get(t[i])) return false;
    m1.set(s[i], i);
    m2.set(t[i], i);
  }
  return true;
}

module.exports = { isIsomorphic };
```

## Fixture contract

- **Standard example case**

  ```js
  return [isIsomorphic('egg', 'add'), isIsomorphic('foo', 'bar')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isIsomorphic('paper', 'title');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isIsomorphic('ab', 'aa');
  ```

  Expected: `false`

**Hinglish:** s char -> t char aur reverse consistent honi chahiye. Conflict ya unequal length false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
