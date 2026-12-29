# Merge Strings Alternately

**Level:** Beginner · **Topics:** Two Pointers, Strings

## Task

Interleave characters from `word1` and `word2`, appending remaining suffix. Implement `mergeAlternately(w1, w2)` and export `{ mergeAlternately }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[mergeAlternately('abc','pqr'), mergeAlternately('ab','pqrs')];
```
Expected output:

```text
["apbqcr","apbqrs"]
```

## Start

1. Open [starter code](../starter/merge-strings-alternately.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs merge-strings-alternately starter` from the repository root.
4. Review the [sample solution](../solution/merge-strings-alternately.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [mergeAlternately('abc','pqr'), mergeAlternately('ab','pqrs')];
  ```

  Expected: `["apbqcr","apbqrs"]`

- **Alternate test case**

  ```js
  return mergeAlternately('abcd','pq');
  ```

  Expected: `"apbqcd"`

- **Edge/boundary case**

  ```js
  return mergeAlternately('','x');
  ```

  Expected: `"x"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
