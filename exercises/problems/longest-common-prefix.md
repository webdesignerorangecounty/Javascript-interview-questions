# Longest Common Prefix

**Level:** Beginner · **Topics:** Strings

## Task

Find longest shared prefix among an array of strings. Implement `longestCommonPrefix(strs)` and export `{ longestCommonPrefix }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/longest-common-prefix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-common-prefix starter` from the repository root.
4. Review the [sample solution](../solution/longest-common-prefix.cjs) and compare approaches.

## Solution explained

**English:** Shrink the initial word's prefix until every subsequent word starts with it.

## Example

```js
longestCommonPrefix(['flower', 'flow', 'flight']);
```

Expected output:

```text
"fl"
```

## Full sample solution

```js
function longestCommonPrefix(strs) {
  if (!strs.length) return '';
  let pre = strs[0];
  for (let i = 1; i < strs.length; i++)
    while (!strs[i].startsWith(pre)) pre = pre.slice(0, -1);
  return pre;
}

module.exports = { longestCommonPrefix };
```

## Fixture contract

- **Standard example case**

  ```js
  return longestCommonPrefix(['flower', 'flow', 'flight']);
  ```

  Expected: `"fl"`

- **Alternate test case**

  ```js
  return longestCommonPrefix(['dog', 'racecar', 'car']);
  ```

  Expected: `""`

- **Edge/boundary case**

  ```js
  return longestCommonPrefix([]);
  ```

  Expected: `""`

**Hinglish:** First string prefix maan kar next words test karo; mismatch par last character hatao until common.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
