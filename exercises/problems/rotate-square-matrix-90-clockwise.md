# Rotate Square Matrix 90° Clockwise

**Level:** Intermediate · **Topics:** Matrix

## Task

Rotate an n×n 2D matrix 90 degrees clockwise in-place. Implement `rotateMatrix(m)` and export `{ rotateMatrix }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/rotate-square-matrix-90-clockwise.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs rotate-square-matrix-90-clockwise starter` from the repository root.
4. Review the [sample solution](../solution/rotate-square-matrix-90-clockwise.cjs) and compare approaches.

## Solution explained

**English:** Transpose square matrix across diagonal, then reverse each row for clockwise rotation.

## Example

```js
rotateMatrix([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
]);
```

Expected output:

```text
[[7,4,1],[8,5,2],[9,6,3]]
```

## Full sample solution

```js
function rotateMatrix(m) {
  const n = m.length;
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) [m[i][j], m[j][i]] = [m[j][i], m[i][j]];
  for (let i = 0; i < n; i++) m[i].reverse();
  return m;
}

module.exports = { rotateMatrix };
```

## Fixture contract

- **Standard example case**

  ```js
  return rotateMatrix([
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]);
  ```

  Expected: `[[7,4,1],[8,5,2],[9,6,3]]`

- **Alternate test case**

  ```js
  return rotateMatrix([
    [1, 2],
    [3, 4],
  ]);
  ```

  Expected: `[[3,1],[4,2]]`

- **Edge/boundary case**

  ```js
  return rotateMatrix([[5]]);
  ```

  Expected: `[[5]]`

**Hinglish:** m[i][j] aur m[j][i] swap transpose; har row reverse se 90-degree clockwise rotation in-place.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
