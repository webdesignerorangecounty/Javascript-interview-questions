# Ransom Note Letter Budget

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Return true if `note` can be constructed from characters of `magazine`. Implement `canConstruct(note, mag)` and export `{ canConstruct }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/ransom-note-letter-budget.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs ransom-note-letter-budget starter` from the repository root.
4. Review the [sample solution](../solution/ransom-note-letter-budget.cjs) and compare approaches.

## Solution explained

**English:** Count available characters and decrement when constructing the requested note; fail on insufficient supply.

## Example

```js
[canConstruct('aa', 'aab'), canConstruct('aa', 'ab')];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function canConstruct(note, mag) {
  const cnt = {};
  for (const c of mag) cnt[c] = (cnt[c] || 0) + 1;
  for (const c of note) {
    if (!cnt[c]) return false;
    cnt[c]--;
  }
  return true;
}

module.exports = { canConstruct };
```

## Fixture contract

- **Standard example case**

  ```js
  return [canConstruct('aa', 'aab'), canConstruct('aa', 'ab')];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return canConstruct('', 'abc');
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return canConstruct('a', '');
  ```

  Expected: `false`

**Hinglish:** Magazine letters ki frequency count karo, note ke each letter par available count decrease. Missing count zero ho toh false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
