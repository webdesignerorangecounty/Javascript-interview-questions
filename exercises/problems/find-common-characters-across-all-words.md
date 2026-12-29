# Find Common Characters Across All Words

**Level:** Beginner · **Topics:** Hashing, Strings

## Task

Return array of characters appearing in every word including duplicates. Implement `commonChars(words)` and export `{ commonChars }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-common-characters-across-all-words.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-common-characters-across-all-words starter` from the repository root.
4. Review the [sample solution](../solution/find-common-characters-across-all-words.cjs) and compare approaches.

## Solution explained

**English:** Build frequency counts for each word and retain minimum frequency of each character across all words.

## Example

```js
commonChars(['bella', 'label', 'roller']);
```

Expected output:

```text
["e","l","l"]
```

## Full sample solution

```js
function commonChars(words) {
  let base = [...words[0]];
  for (let i = 1; i < words.length; i++) {
    const pool = [...words[i]],
      next = [];
    for (const ch of base) {
      const idx = pool.indexOf(ch);
      if (idx !== -1) {
        next.push(ch);
        pool.splice(idx, 1);
      }
    }
    base = next;
  }
  return base;
}

module.exports = { commonChars };
```

## Fixture contract

- **Standard example case**

  ```js
  return commonChars(['bella', 'label', 'roller']);
  ```

  Expected: `["e","l","l"]`

- **Alternate test case**

  ```js
  return commonChars(['cool', 'lock', 'cook']);
  ```

  Expected: `["c","o"]`

- **Edge/boundary case**

  ```js
  return commonChars(['a']);
  ```

  Expected: `["a"]`

**Hinglish:** Har letter ka min count all words mein common occurrences decide. min times char append.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
