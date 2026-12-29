# Word Pattern Bijection Match

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Verify bijection between pattern letters and space-separated words. Implement `wordPattern(pat, s)` and export `{ wordPattern }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/word-pattern-bijection-match.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs word-pattern-bijection-match starter` from the repository root.
4. Review the [sample solution](../solution/word-pattern-bijection-match.cjs) and compare approaches.

## Solution explained

**English:** Split words and map pattern symbols to words bijectively, rejecting conflicts in either direction.

## Example

```js
[wordPattern('abba', 'dog cat cat dog'), wordPattern('abba', 'dog cat cat fish')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function wordPattern(pat, s) {
  const w = s.split(' ');
  if (pat.length !== w.length) return false;
  const m1 = new Map(),
    m2 = new Map();
  for (let i = 0; i < pat.length; i++) {
    const ch = pat[i],
      wd = w[i];
    if ((m1.has(ch) && m1.get(ch) !== wd) || (m2.has(wd) && m2.get(wd) !== ch))
      return false;
    m1.set(ch, wd);
    m2.set(wd, ch);
  }
  return true;
}

module.exports = { wordPattern };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    wordPattern('abba', 'dog cat cat dog'),
    wordPattern('abba', 'dog cat cat fish'),
  ];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return wordPattern('aaaa', 'dog cat cat dog');
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return wordPattern('a', 'hi');
  ```

  Expected: `true`

**Hinglish:** Pattern letters aur word count equal hona chahiye. Do maps se har letter-word ki one-to-one mapping verify karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
