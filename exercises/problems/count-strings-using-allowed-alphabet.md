# Count Strings Using Allowed Alphabet

**Level:** Beginner · **Topics:** Strings, Hashing

## Task

Count words whose characters all exist inside `allowed`. Implement `countConsistentStrings(allowed, words)` and export `{ countConsistentStrings }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-strings-using-allowed-alphabet.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-strings-using-allowed-alphabet starter` from the repository root.
4. Review the [sample solution](../solution/count-strings-using-allowed-alphabet.cjs) and compare approaches.

## Solution explained

**English:** Build Set of allowed characters and count words whose every character belongs to it.

## Example

```js
countConsistentStrings('ab', ['ad', 'bd', 'aaab', 'baa', 'badab']);
```

Expected output:

```text
2
```

## Full sample solution

```js
function countConsistentStrings(allowed, words) {
  const set = new Set(allowed);
  return words.filter((w) => [...w].every((c) => set.has(c))).length;
}

module.exports = { countConsistentStrings };
```

## Fixture contract

- **Standard example case**

  ```js
  return countConsistentStrings('ab', ['ad', 'bd', 'aaab', 'baa', 'badab']);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return countConsistentStrings('abc', ['a', 'b', 'c', 'ab', 'ac', 'bc', 'abc']);
  ```

  Expected: `7`

- **Edge/boundary case**

  ```js
  return countConsistentStrings('a', ['b']);
  ```

  Expected: `0`

**Hinglish:** Each word ke har letter allowed Set mein hona chahiye. Ek disallowed letter word reject.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
