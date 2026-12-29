# Spiral Matrix Traversal

**Level:** Intermediate · **Topics:** Matrix, Arrays

## Task

Return elements of an m×n matrix in clockwise spiral order. Implement `spiralOrder(mat)` and export `{ spiralOrder }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/spiral-matrix-traversal.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs spiral-matrix-traversal starter` from the repository root.
4. Review the [sample solution](../solution/spiral-matrix-traversal.cjs) and compare approaches.

## Solution explained

**English:** Traverse matrix boundaries clockwise and shrink top/right/bottom/left until they cross.

## Example

```js
spiralOrder([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]);
```

Expected output:

```text
[1,2,3,6,9,8,7,4,5]
```

## Full sample solution

```js
function spiralOrder(mat) {
  if (!mat.length) return [];
  const out = [];
  let top = 0,
    bot = mat.length - 1,
    left = 0,
    right = mat[0].length - 1;
  while (top <= bot && left <= right) {
    for (let c = left; c <= right; c++) out.push(mat[top][c]);
    top++;
    for (let r = top; r <= bot; r++) out.push(mat[r][right]);
    right--;
    if (top <= bot) {
      for (let c = right; c >= left; c--) out.push(mat[bot][c]);
      bot--;
    }
    if (left <= right) {
      for (let r = bot; r >= top; r--) out.push(mat[r][left]);
      left++;
    }
  }
  return out;
}

module.exports = { spiralOrder };
```

## Fixture contract

- **Standard example case**

  ```js
  return spiralOrder([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]);
  ```

  Expected: `[1,2,3,6,9,8,7,4,5]`

- **Alternate test case**

  ```js
  return spiralOrder([
    [1, 2],
    [3, 4],
  ]);
  ```

  Expected: `[1,2,4,3]`

- **Edge/boundary case**

  ```js
  return spiralOrder([[7]]);
  ```

  Expected: `[7]`

**Hinglish:** Top row, right column, bottom reverse, left reverse visit karo; boundaries update se duplicate traversal avoid.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
