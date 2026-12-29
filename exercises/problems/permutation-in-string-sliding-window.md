# Permutation in String (Sliding Window)

**Level:** Intermediate · **Topics:** Sliding Window, Strings

## Task

Return true if `s2` contains any permutation of `s1`. Implement `checkInclusion(s1, s2)` and export `{ checkInclusion }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[checkInclusion('ab','eidbaooo'), checkInclusion('ab','eidboaoo')];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/permutation-in-string-sliding-window.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs permutation-in-string-sliding-window starter` from the repository root.
4. Review the [sample solution](../solution/permutation-in-string-sliding-window.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [checkInclusion('ab','eidbaooo'), checkInclusion('ab','eidboaoo')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return checkInclusion('adc','dcda');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return checkInclusion('ab','a');
  ```

  Expected: `false`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
