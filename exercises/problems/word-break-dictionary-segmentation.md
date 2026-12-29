# Word Break Dictionary Segmentation

**Level:** Intermediate · **Topics:** Dynamic Programming, Strings

## Task

Return true if string `s` can be segmented into dictionary words. Implement `wordBreak(s, wordDict)` and export `{ wordBreak }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/word-break-dictionary-segmentation.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs word-break-dictionary-segmentation starter` from the repository root.
4. Review the [sample solution](../solution/word-break-dictionary-segmentation.cjs) and compare approaches.

## Solution explained

**English:** Mark dp[i] true if a prior reachable prefix ends before a dictionary word spanning to i.

## Example

```js
wordBreak('leetcode', ['leet', 'code']);
```

Expected output:

```text
true
```

## Full sample solution

```js
function wordBreak(s, wordDict) {
  const set = new Set(wordDict),
    dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++)
    for (let j = 0; j < i; j++)
      if (dp[j] && set.has(s.slice(j, i))) {
        dp[i] = true;
        break;
      }
  return dp[s.length];
}

module.exports = { wordBreak };
```

## Fixture contract

- **Standard example case**

  ```js
  return wordBreak('leetcode', ['leet', 'code']);
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return wordBreak('catsandog', ['cats', 'dog', 'sand', 'and', 'cat']);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return wordBreak('applepenapple', ['apple', 'pen']);
  ```

  Expected: `true`

**Hinglish:** String prefix segmentation DP: agar dp[j] true aur s[j:i] dictionary word hai toh dp[i] true. End reachable answer.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
