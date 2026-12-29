# Find All Anagram Start Indices in String

**Level:** Intermediate · **Topics:** Sliding Window, Strings

## Task

Return start indices of all anagrams of `p` inside `s`. Implement `findAnagrams(s, p)` and export `{ findAnagrams }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-all-anagram-start-indices-in-string.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-all-anagram-start-indices-in-string starter` from the repository root.
4. Review the [sample solution](../solution/find-all-anagram-start-indices-in-string.cjs) and compare approaches.

## Solution explained

**English:** Maintain a fixed-length character frequency window matching the pattern counts; return matching starts.

## Example

```js
[findAnagrams('cbaebabacd', 'abc'), findAnagrams('abab', 'ab')];
```

Expected output:

```text
[[0,6],[0,1,2]]
```

## Full sample solution

```js
function findAnagrams(s, p) {
  if (s.length < p.length) return [];
  const need = new Array(26).fill(0),
    cur = new Array(26).fill(0);
  for (const c of p) need[c.charCodeAt(0) - 97]++;
  const key = need.join(','),
    res = [];
  for (let i = 0; i < s.length; i++) {
    cur[s.charCodeAt(i) - 97]++;
    if (i >= p.length) cur[s.charCodeAt(i - p.length) - 97]--;
    if (i >= p.length - 1 && cur.join(',') === key) res.push(i - p.length + 1);
  }
  return res;
}

module.exports = { findAnagrams };
```

## Fixture contract

- **Standard example case**

  ```js
  return [findAnagrams('cbaebabacd', 'abc'), findAnagrams('abab', 'ab')];
  ```

  Expected: `[[0,6],[0,1,2]]`

- **Alternate test case**

  ```js
  return findAnagrams('a', 'ab');
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return findAnagrams('abc', 'abc');
  ```

  Expected: `[0]`

**Hinglish:** Pattern length jitni window. Incoming count add/outgoing remove, counts equal par starting index collect.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
