# Longest Common Prefix

**Level:** Beginner · **Topics:** Strings

## Task

Find longest shared prefix among an array of strings. Implement `longestCommonPrefix(strs)` and export `{ longestCommonPrefix }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
longestCommonPrefix(['flower','flow','flight']);
```
Expected output:

```text
"fl"
```

## Start

1. Open [starter code](../starter/longest-common-prefix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-common-prefix starter` from the repository root.
4. Review the [sample solution](../solution/longest-common-prefix.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return longestCommonPrefix(['flower','flow','flight']);
  ```

  Expected: `"fl"`

- **Alternate test case**

  ```js
  return longestCommonPrefix(['dog','racecar','car']);
  ```

  Expected: `""`

- **Edge/boundary case**

  ```js
  return longestCommonPrefix([]);
  ```

  Expected: `""`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
