# Check If Two String Arrays Equal

**Level:** Beginner · **Topics:** Strings, Arrays

## Task

Return true if concatenating `word1` equals concatenating `word2`. Implement `arrayStringsAreEqual(w1, w2)` and export `{ arrayStringsAreEqual }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-if-two-string-arrays-equal.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-if-two-string-arrays-equal starter` from the repository root.
4. Review the [sample solution](../solution/check-if-two-string-arrays-equal.cjs) and compare approaches.

## Solution explained

**English:** Join the array segments into strings and compare the concatenated values.

## Example

```js
[
  arrayStringsAreEqual(['ab', 'c'], ['a', 'bc']),
  arrayStringsAreEqual(['a', 'cb'], ['ab', 'c']),
];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function arrayStringsAreEqual(w1, w2) {
  return w1.join('') === w2.join('');
}

module.exports = { arrayStringsAreEqual };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    arrayStringsAreEqual(['ab', 'c'], ['a', 'bc']),
    arrayStringsAreEqual(['a', 'cb'], ['ab', 'c']),
  ];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return arrayStringsAreEqual([], []);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return arrayStringsAreEqual(['abc'], ['a', 'b', 'c']);
  ```

  Expected: `true`

**Hinglish:** Segment boundaries matter nahi: ['ab','c'] aur ['a','bc'] dono 'abc', equality true.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
