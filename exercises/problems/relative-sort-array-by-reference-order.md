# Relative Sort Array by Reference Order

**Level:** Beginner · **Topics:** Sorting, Hashing

## Task

Sort `arr1` matching relative order in `arr2`; append remaining elements ascending. Implement `relativeSortArray(a1, a2)` and export `{ relativeSortArray }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/relative-sort-array-by-reference-order.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs relative-sort-array-by-reference-order starter` from the repository root.
4. Review the [sample solution](../solution/relative-sort-array-by-reference-order.cjs) and compare approaches.

## Solution explained

**English:** Use reference ordering for specified values and numeric ascending order for all remaining values.

## Example

```js
relativeSortArray([2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19], [2, 1, 4, 3, 9, 6]);
```

Expected output:

```text
[2,2,2,1,4,3,3,9,6,7,19]
```

## Full sample solution

```js
function relativeSortArray(a1, a2) {
  const rank = new Map(a2.map((v, i) => [v, i]));
  return [...a1].sort((a, b) => {
    const ra = rank.has(a) ? rank.get(a) : Infinity,
      rb = rank.has(b) ? rank.get(b) : Infinity;
    return ra !== rb ? ra - rb : a - b;
  });
}

module.exports = { relativeSortArray };
```

## Fixture contract

- **Standard example case**

  ```js
  return relativeSortArray([2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19], [2, 1, 4, 3, 9, 6]);
  ```

  Expected: `[2,2,2,1,4,3,3,9,6,7,19]`

- **Alternate test case**

  ```js
  return relativeSortArray([28, 6, 22, 8, 44, 17], [22, 28, 8, 6]);
  ```

  Expected: `[22,28,8,6,17,44]`

- **Edge/boundary case**

  ```js
  return relativeSortArray([], []);
  ```

  Expected: `[]`

**Hinglish:** Second array rank Map; first array values known ranks par sort. Unlisted elements ascending last.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
