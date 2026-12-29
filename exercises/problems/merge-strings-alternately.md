# Merge Strings Alternately

**Level:** Beginner · **Topics:** Two Pointers, Strings

## Task

Interleave characters from `word1` and `word2`, appending remaining suffix. Implement `mergeAlternately(w1, w2)` and export `{ mergeAlternately }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/merge-strings-alternately.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs merge-strings-alternately starter` from the repository root.
4. Review the [sample solution](../solution/merge-strings-alternately.cjs) and compare approaches.

## Solution explained

**English:** Alternate available characters from both strings and append any remaining tail.

## Example

```js
[mergeAlternately('abc', 'pqr'), mergeAlternately('ab', 'pqrs')];
```

Expected output:

```text
["apbqcr","apbqrs"]
```

## Full sample solution

```js
function mergeAlternately(w1, w2) {
  let out = '',
    n = Math.max(w1.length, w2.length);
  for (let i = 0; i < n; i++) {
    if (i < w1.length) out += w1[i];
    if (i < w2.length) out += w2[i];
  }
  return out;
}

module.exports = { mergeAlternately };
```

## Fixture contract

- **Standard example case**

  ```js
  return [mergeAlternately('abc', 'pqr'), mergeAlternately('ab', 'pqrs')];
  ```

  Expected: `["apbqcr","apbqrs"]`

- **Alternate test case**

  ```js
  return mergeAlternately('abcd', 'pq');
  ```

  Expected: `"apbqcd"`

- **Edge/boundary case**

  ```js
  return mergeAlternately('', 'x');
  ```

  Expected: `"x"`

**Hinglish:** i se first char, second char push; shorter exhausted hone par longer remainder continue.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
