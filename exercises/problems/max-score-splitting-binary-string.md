# Max Score Splitting Binary String

**Level:** Beginner · **Topics:** Strings, Prefix Sum

## Task

Split `0`/`1` string into two non-empty halves maximizing zerosLeft + onesRight. Implement `maxScoreSplit(s)` and export `{ maxScoreSplit }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/max-score-splitting-binary-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs max-score-splitting-binary-string starter` from the repository root.
4. Review the [sample solution](../solution/max-score-splitting-binary-string.cjs) and compare approaches.

## Solution explained

**English:** For each valid split between characters, maximize left zero count plus right one count.

## Example

```js
[maxScoreSplit('011101'), maxScoreSplit('00111')];
```

Expected output:

```text
[5,5]
```

## Full sample solution

```js
function maxScoreSplit(s) {
  let ones = 0;
  for (const c of s) if (c === '1') ones++;
  let zeros = 0,
    best = 0;
  for (let i = 0; i < s.length - 1; i++) {
    if (s[i] === '0') zeros++;
    else ones--;
    best = Math.max(best, zeros + ones);
  }
  return best;
}

module.exports = { maxScoreSplit };
```

## Fixture contract

- **Standard example case**

  ```js
  return [maxScoreSplit('011101'), maxScoreSplit('00111')];
  ```

  Expected: `[5,5]`

- **Alternate test case**

  ```js
  return maxScoreSplit('1111');
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return maxScoreSplit('00');
  ```

  Expected: `1`

**Hinglish:** Split both nonempty. Left move par zero count add, right se removed one subtract, best score.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
