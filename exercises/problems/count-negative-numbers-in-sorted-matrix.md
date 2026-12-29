# Count Negative Numbers in Sorted Matrix

**Level:** Beginner · **Topics:** Matrix, Binary Search

## Task

Count negative numbers in row/col descending sorted matrix. Implement `countNegatives(grid)` and export `{ countNegatives }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-negative-numbers-in-sorted-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-negative-numbers-in-sorted-matrix starter` from the repository root.
4. Review the [sample solution](../solution/count-negative-numbers-in-sorted-matrix.cjs) and compare approaches.

## Solution explained

**English:** Scan from upper-right corner of a nonincreasing matrix; a negative cell means all cells below in that column are negative.

## Example

```js
countNegatives([
  [4, 3, 2, -1],
  [3, 2, 1, -1],
  [1, 1, -1, -2],
  [-1, -1, -2, -3],
]);
```

Expected output:

```text
8
```

## Full sample solution

```js
function countNegatives(grid) {
  let cnt = 0,
    r = 0,
    c = grid[0].length - 1;
  while (r < grid.length && c >= 0) {
    if (grid[r][c] < 0) {
      cnt += grid.length - r;
      c--;
    } else r++;
  }
  return cnt;
}

module.exports = { countNegatives };
```

## Fixture contract

- **Standard example case**

  ```js
  return countNegatives([
    [4, 3, 2, -1],
    [3, 2, 1, -1],
    [1, 1, -1, -2],
    [-1, -1, -2, -3],
  ]);
  ```

  Expected: `8`

- **Alternate test case**

  ```js
  return countNegatives([
    [3, 2],
    [1, 0],
  ]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return countNegatives([[-1]]);
  ```

  Expected: `1`

**Hinglish:** Top-right se scan. Negative mila toh neeche remaining rows ka count add aur left move; nonnegative par down move.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
