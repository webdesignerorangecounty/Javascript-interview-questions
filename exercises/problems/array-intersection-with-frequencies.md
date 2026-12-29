# Array Intersection With Frequencies

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Return intersection preserving minimum duplicate counts. Implement `intersectMultiset(a, b)` and export `{ intersectMultiset }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/array-intersection-with-frequencies.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs array-intersection-with-frequencies starter` from the repository root.
4. Review the [sample solution](../solution/array-intersection-with-frequencies.cjs) and compare approaches.

## Solution explained

**English:** Count frequencies of one array and consume a count for every match from the other.

## Example

```js
intersectMultiset([1, 2, 2, 1], [2, 2]);
```

Expected output:

```text
[2,2]
```

## Full sample solution

```js
function intersectMultiset(a, b) {
  const m = new Map(),
    out = [];
  for (const x of a) m.set(x, (m.get(x) || 0) + 1);
  for (const y of b)
    if (m.get(y) > 0) {
      out.push(y);
      m.set(y, m.get(y) - 1);
    }
  return out;
}

module.exports = { intersectMultiset };
```

## Fixture contract

- **Standard example case**

  ```js
  return intersectMultiset([1, 2, 2, 1], [2, 2]);
  ```

  Expected: `[2,2]`

- **Alternate test case**

  ```js
  return intersectMultiset([4, 9, 5], [9, 4, 9, 8, 4]);
  ```

  Expected: `[9,4]`

- **Edge/boundary case**

  ```js
  return intersectMultiset([], [1]);
  ```

  Expected: `[]`

**Hinglish:** Duplicate common values min frequency tak retain. Match par count decrement, zero par skip.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
