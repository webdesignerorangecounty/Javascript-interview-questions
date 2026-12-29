# Minimum Window Substring

**Level:** Advanced · **Topics:** Sliding Window, Strings

## Task

Find smallest substring of `s` containing all characters of `t`. Implement `minWindow(s, t)` and export `{ minWindow }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/minimum-window-substring.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-window-substring starter` from the repository root.
4. Review the [sample solution](../solution/minimum-window-substring.cjs) and compare approaches.

## Solution explained

**English:** Use required character frequencies and a shrinking window; save shortest window satisfying all counts.

## Example

```js
minWindow('ADOBECODEBANC', 'ABC');
```

Expected output:

```text
"BANC"
```

## Full sample solution

```js
function minWindow(s, t) {
  if (!t || s.length < t.length) return '';
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let missing = t.length,
    l = 0,
    best = [0, Infinity];
  for (let r = 0; r < s.length; r++) {
    if (need.has(s[r])) {
      if (need.get(s[r]) > 0) missing--;
      need.set(s[r], need.get(s[r]) - 1);
    }
    while (missing === 0) {
      if (r - l + 1 < best[1]) best = [l, r - l + 1];
      if (need.has(s[l])) {
        need.set(s[l], need.get(s[l]) + 1);
        if (need.get(s[l]) > 0) missing++;
      }
      l++;
    }
  }
  return best[1] === Infinity ? '' : s.slice(best[0], best[0] + best[1]);
}

module.exports = { minWindow };
```

## Fixture contract

- **Standard example case**

  ```js
  return minWindow('ADOBECODEBANC', 'ABC');
  ```

  Expected: `"BANC"`

- **Alternate test case**

  ```js
  return minWindow('a', 'aa');
  ```

  Expected: `""`

- **Edge/boundary case**

  ```js
  return minWindow('a', 'a');
  ```

  Expected: `"a"`

**Hinglish:** Right expand jab tak t ke counts covered, left shrink karke minimal length track; missing char badhe toh expand again.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
