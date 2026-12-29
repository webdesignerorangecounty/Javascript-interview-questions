# Count Vowel Strings in Range

**Level:** Beginner · **Topics:** Strings, Arrays

## Task

Count strings in `[left..right]` starting and ending with a vowel. Implement `vowelStrings(words, l, r)` and export `{ vowelStrings }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-vowel-strings-in-range.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-vowel-strings-in-range starter` from the repository root.
4. Review the [sample solution](../solution/count-vowel-strings-in-range.cjs) and compare approaches.

## Solution explained

**English:** Count selected-range words whose first and last letter both belong to lowercase vowel set.

## Example

```js
vowelStrings(['are', 'amy', 'u'], 0, 2);
```

Expected output:

```text
2
```

## Full sample solution

```js
function vowelStrings(words, l, r) {
  const v = new Set('aeiou');
  let c = 0;
  for (let i = l; i <= r; i++) {
    const w = words[i];
    if (v.has(w[0]) && v.has(w[w.length - 1])) c++;
  }
  return c;
}

module.exports = { vowelStrings };
```

## Fixture contract

- **Standard example case**

  ```js
  return vowelStrings(['are', 'amy', 'u'], 0, 2);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return vowelStrings(['hey', 'aeo', 'mu', 'ooo', 'artro'], 1, 4);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return vowelStrings(['a'], 0, 0);
  ```

  Expected: `1`

**Hinglish:** Indices l..r inclusive, w[0] aur last char vowels hon toh count++. Middle letters irrelevant.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
