# Check Isomorphic Strings

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Return true if characters in `s` map one-to-one preserving order to `t`. Implement `isIsomorphic(s, t)` and export `{ isIsomorphic }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[isIsomorphic('egg','add'), isIsomorphic('foo','bar')];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/check-isomorphic-strings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-isomorphic-strings starter` from the repository root.
4. Review the [sample solution](../solution/check-isomorphic-strings.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [isIsomorphic('egg','add'), isIsomorphic('foo','bar')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isIsomorphic('paper','title');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isIsomorphic('ab','aa');
  ```

  Expected: `false`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
