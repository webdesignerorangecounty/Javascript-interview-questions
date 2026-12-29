# Check Three Points Are Non-Collinear

**Level:** Beginner · **Topics:** Math

## Task

Return true if 3 `(x, y)` points are distinct and not on one straight line. Implement `isBoomerang(p)` and export `{ isBoomerang }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-three-points-are-non-collinear.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-three-points-are-non-collinear starter` from the repository root.
4. Review the [sample solution](../solution/check-three-points-are-non-collinear.cjs) and compare approaches.

## Solution explained

**English:** Compute cross product of vectors between three points; nonzero implies noncollinearity.

## Example

```js
[
  isBoomerang([
    [1, 1],
    [2, 3],
    [3, 2],
  ]),
  isBoomerang([
    [1, 1],
    [2, 2],
    [3, 3],
  ]),
];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function isBoomerang(p) {
  return (
    (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) !==
    (p[2][0] - p[0][0]) * (p[1][1] - p[0][1])
  );
}

module.exports = { isBoomerang };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    isBoomerang([
      [1, 1],
      [2, 3],
      [3, 2],
    ]),
    isBoomerang([
      [1, 1],
      [2, 2],
      [3, 3],
    ]),
  ];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return isBoomerang([
    [0, 0],
    [1, 0],
    [0, 1],
  ]);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isBoomerang([
    [1, 1],
    [1, 1],
    [2, 3],
  ]);
  ```

  Expected: `false`

**Hinglish:** Cross product (x2-x1)*(y3-y1)-(y2-y1)*(x3-x1) zero ho toh straight line. Nonzero par three points collinear nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
