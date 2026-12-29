# Search Sorted 2D Matrix

**Level:** Intermediate · **Topics:** Binary Search, Matrix

## Task

Search `target` in row-sorted matrix where next row exceeds previous row. Implement `searchMatrix(m, target)` and export `{ searchMatrix }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/search-sorted-2d-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs search-sorted-2d-matrix starter` from the repository root.
4. Review the [sample solution](../solution/search-sorted-2d-matrix.cjs) and compare approaches.

## Solution explained

**English:** Binary-search the conceptual flattened matrix using index-to-row/column conversion.

## Example

```js
searchMatrix(
  [
    [1, 3, 5, 7],
    [10, 11, 16, 20],
    [23, 30, 34, 60],
  ],
  3
);
```

Expected output:

```text
true
```

## Full sample solution

```js
function searchMatrix(m, target) {
  if (!m.length) return false;
  const rows = m.length,
    cols = m[0].length;
  let l = 0,
    r = rows * cols - 1;
  while (l <= r) {
    const mid = (l + r) >> 1,
      val = m[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    if (val < target) l = mid + 1;
    else r = mid - 1;
  }
  return false;
}

module.exports = { searchMatrix };
```

## Fixture contract

- **Standard example case**

  ```js
  return searchMatrix(
    [
      [1, 3, 5, 7],
      [10, 11, 16, 20],
      [23, 30, 34, 60],
    ],
    3
  );
  ```

  Expected: `true`

- **Alternate test case**

  ```js
  return searchMatrix(
    [
      [1, 3, 5, 7],
      [10, 11, 16, 20],
    ],
    13
  );
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return searchMatrix([[1]], 1);
  ```

  Expected: `true`

**Hinglish:** Sorted 2D matrix ko virtual 1D treat karo, index/cols floor row aur modulo column. Target compare se half discard.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
