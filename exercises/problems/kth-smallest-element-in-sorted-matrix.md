# Kth Smallest Element in Sorted Matrix

**Level:** Intermediate · **Topics:** Matrix, Binary Search

## Task

Find the `k`th smallest element in row/col sorted matrix. Implement `kthSmallestMatrix(mat, k)` and export `{ kthSmallestMatrix }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/kth-smallest-element-in-sorted-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs kth-smallest-element-in-sorted-matrix starter` from the repository root.
4. Review the [sample solution](../solution/kth-smallest-element-in-sorted-matrix.cjs) and compare approaches.

## Solution explained

**English:** Flatten matrix, numeric-sort all entries, and return index k-1.

## Example

```js
kthSmallestMatrix(
  [
    [1, 5, 9],
    [10, 11, 13],
    [12, 13, 15],
  ],
  8
);
```

Expected output:

```text
13
```

## Full sample solution

```js
function kthSmallestMatrix(mat, k) {
  return mat.flat().sort((a, b) => a - b)[k - 1];
}

module.exports = { kthSmallestMatrix };
```

## Fixture contract

- **Standard example case**

  ```js
  return kthSmallestMatrix(
    [
      [1, 5, 9],
      [10, 11, 13],
      [12, 13, 15],
    ],
    8
  );
  ```

  Expected: `13`

- **Alternate test case**

  ```js
  return kthSmallestMatrix([[-5]], 1);
  ```

  Expected: `-5`

- **Edge/boundary case**

  ```js
  return kthSmallestMatrix(
    [
      [1, 2],
      [1, 3],
    ],
    2
  );
  ```

  Expected: `1`

**Hinglish:** Matrix values flat aur sort ascending; k-th smallest position k-1. Simpler solution memory/sort cost leta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
