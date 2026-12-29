# Most Common Non-Banned Word

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Find most frequent lowercase word in paragraph not present in `banned`. Implement `mostCommonWord(p, banned)` and export `{ mostCommonWord }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/most-common-non-banned-word.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs most-common-non-banned-word starter` from the repository root.
4. Review the [sample solution](../solution/most-common-non-banned-word.cjs) and compare approaches.

## Solution explained

**English:** Tokenize and normalize paragraph, exclude banned words and choose most frequent allowed word.

## Example

```js
mostCommonWord('Bob hit a ball, the hit BALL flew far after it was hit.', [
  'hit',
]);
```

Expected output:

```text
"ball"
```

## Full sample solution

```js
function mostCommonWord(p, banned) {
  const ban = new Set(banned.map((w) => w.toLowerCase())),
    m = new Map();
  let best = '',
    max = 0;
  for (const w of p.toLowerCase().match(/[a-z]+/g) || []) {
    if (!ban.has(w)) {
      const c = (m.get(w) || 0) + 1;
      m.set(w, c);
      if (c > max) {
        max = c;
        best = w;
      }
    }
  }
  return best;
}

module.exports = { mostCommonWord };
```

## Fixture contract

- **Standard example case**

  ```js
  return mostCommonWord('Bob hit a ball, the hit BALL flew far after it was hit.', [
    'hit',
  ]);
  ```

  Expected: `"ball"`

- **Alternate test case**

  ```js
  return mostCommonWord('a.', []);
  ```

  Expected: `"a"`

- **Edge/boundary case**

  ```js
  return mostCommonWord('Hi hi bye', ['hi']);
  ```

  Expected: `"bye"`

**Hinglish:** Paragraph lowercase aur word tokens extract karo. Banned Set mein words skip, remaining frequencies ka maximum choose.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
