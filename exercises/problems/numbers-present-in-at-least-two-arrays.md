# Numbers Present in At Least Two Arrays

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Return distinct values present in at least 2 of the 3 arrays. Implement `twoOutOfThree(a, b, c)` and export `{ twoOutOfThree }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/numbers-present-in-at-least-two-arrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs numbers-present-in-at-least-two-arrays starter` from the repository root.
4. Review the [sample solution](../solution/numbers-present-in-at-least-two-arrays.cjs) and compare approaches.

## Solution explained

**English:** Deduplicate each input, count array membership per value, and keep numbers present in at least two arrays.

## Example

```js
twoOutOfThree([1, 1, 3, 2], [2, 3], [3]).sort((x, y) => x - y);
```

Expected output:

```text
[2,3]
```

## Full sample solution

```js
function twoOutOfThree(a, b, c) {
  const s1 = new Set(a),
    s2 = new Set(b),
    s3 = new Set(c),
    all = new Set([...s1, ...s2, ...s3]);
  return [...all].filter((x) => s1.has(x) + s2.has(x) + s3.has(x) >= 2);
}

module.exports = { twoOutOfThree };
```

## Fixture contract

- **Standard example case**

  ```js
  return twoOutOfThree([1, 1, 3, 2], [2, 3], [3]).sort((x, y) => x - y);
  ```

  Expected: `[2,3]`

- **Alternate test case**

  ```js
  return twoOutOfThree([1, 2], [3, 4], [5, 6]);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return twoOutOfThree([1], [1], [2]);
  ```

  Expected: `[1]`

**Hinglish:** Har array ke within duplicates ignore; cross-array membership count>=2 value output.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
