# Valid Anagram (O(n) Frequency)

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Return true if `t` is an anagram of `s`. Implement `isAnagram(s, t)` and export `{ isAnagram }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/valid-anagram-o-n-frequency.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs valid-anagram-o-n-frequency starter` from the repository root.
4. Review the [sample solution](../solution/valid-anagram-o-n-frequency.cjs) and compare approaches.

## Solution explained

**English:** Count characters in one string and consume counts while scanning the other; lengths must match.

## Example

```js
[isAnagram('anagram', 'nagaram'), isAnagram('rat', 'car')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const cnt = {};
  for (const c of s) cnt[c] = (cnt[c] || 0) + 1;
  for (const c of t) {
    if (!cnt[c]) return false;
    cnt[c]--;
  }
  return true;
}

module.exports = { isAnagram };
```

## Fixture contract

- **Standard example case**

  ```js
  return [isAnagram('anagram', 'nagaram'), isAnagram('rat', 'car')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isAnagram('a', 'ab');
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isAnagram('', '');
  ```

  Expected: `true`

**Hinglish:** Frequency count characters add, second string subtract. Extra/missing char par anagram false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
