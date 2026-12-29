# Minimum Window Substring

**Level:** Advanced · **Topics:** Sliding Window, Strings

## Task

Find smallest substring of `s` containing all characters of `t`. Implement `minWindow(s, t)` and export `{ minWindow }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
minWindow('ADOBECODEBANC', 'ABC');
```
Expected output:

```text
"BANC"
```

## Start

1. Open [starter code](../starter/minimum-window-substring.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-window-substring starter` from the repository root.
4. Review the [sample solution](../solution/minimum-window-substring.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return minWindow('ADOBECODEBANC', 'ABC');
  ```

  Expected: `"BANC"`

- **Alternate test case**

  ```js
  return minWindow('a', 'aa');
  ```

  Expected: `""`

- **Edge/boundary case**

  ```js
  return minWindow('a', 'a');
  ```

  Expected: `"a"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
