# Group Anagrams Together

**Level:** Intermediate · **Topics:** Hashing, Strings

## Task

Group strings that are anagrams of each other. Implement `groupAnagrams(strs)` and export `{ groupAnagrams }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/group-anagrams-together.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs group-anagrams-together starter` from the repository root.
4. Review the [sample solution](../solution/group-anagrams-together.cjs) and compare approaches.

## Solution explained

**English:** Sort letters of each word to form a canonical signature, then group by signature.

## Example

```js
groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']).length;
```

Expected output:

```text
3
```

## Full sample solution

```js
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const k = s.split('').sort().join('');
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(s);
  }
  return Array.from(map.values());
}

module.exports = { groupAnagrams };
```

## Fixture contract

- **Standard example case**

  ```js
  return groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat']).length;
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return groupAnagrams(['']).length;
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return groupAnagrams([]).length;
  ```

  Expected: `0`

**Hinglish:** Anagram ke letters sort hone par same key milti hai; Map mein same key ke words collect karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
