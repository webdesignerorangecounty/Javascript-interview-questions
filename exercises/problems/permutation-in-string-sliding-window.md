# Permutation in String (Sliding Window)

**Level:** Intermediate · **Topics:** Sliding Window, Strings

## Task

Return true if `s2` contains any permutation of `s1`. Implement `checkInclusion(s1, s2)` and export `{ checkInclusion }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/permutation-in-string-sliding-window.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs permutation-in-string-sliding-window starter` from the repository root.
4. Review the [sample solution](../solution/permutation-in-string-sliding-window.cjs) and compare approaches.

## Solution explained

**English:** Slide pattern-length window over text and check whether any window's character counts match target.

## Example

```js
[checkInclusion('ab', 'eidbaooo'), checkInclusion('ab', 'eidboaoo')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function checkInclusion(s1, s2) {
  if (s2.length < s1.length) return false;
  const need = new Array(26).fill(0),
    cur = new Array(26).fill(0);
  for (const c of s1) need[c.charCodeAt(0) - 97]++;
  const t = need.join(',');
  for (let i = 0; i < s2.length; i++) {
    cur[s2.charCodeAt(i) - 97]++;
    if (i >= s1.length) cur[s2.charCodeAt(i - s1.length) - 97]--;
    if (i >= s1.length - 1 && cur.join(',') === t) return true;
  }
  return false;
}

module.exports = { checkInclusion };
```

## Fixture contract

- **Standard example case**

  ```js
  return [checkInclusion('ab', 'eidbaooo'), checkInclusion('ab', 'eidboaoo')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return checkInclusion('adc', 'dcda');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return checkInclusion('ab', 'a');
  ```

  Expected: `false`

**Hinglish:** Permutation contiguous substring ke letter counts same hote hain. Fixed-size window match milte hi true.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
