# Find Nearest Valid Point Sharing X or Y

**Level:** Beginner · **Topics:** Arrays, Math

## Task

Among points sharing `x` or `y`, return index with smallest Manhattan distance, else `-1`. Implement `nearestValidPoint(x, y, pts)` and export `{ nearestValidPoint }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-nearest-valid-point-sharing-x-or-y.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-nearest-valid-point-sharing-x-or-y starter` from the repository root.
4. Review the [sample solution](../solution/find-nearest-valid-point-sharing-x-or-y.cjs) and compare approaches.

## Solution explained

**English:** For each point sharing x or y with target, minimize Manhattan distance, preserving earliest tie index.

## Example

```js
nearestValidPoint(3, 4, [
  [1, 2],
  [3, 1],
  [2, 4],
  [2, 3],
  [4, 4],
]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function nearestValidPoint(x, y, pts) {
  let best = Infinity,
    idx = -1;
  pts.forEach(([px, py], i) => {
    if (px === x || py === y) {
      const d = Math.abs(px - x) + Math.abs(py - y);
      if (d < best) {
        best = d;
        idx = i;
      }
    }
  });
  return idx;
}

module.exports = { nearestValidPoint };
```

## Fixture contract

- **Standard example case**

  ```js
  return nearestValidPoint(3, 4, [
    [1, 2],
    [3, 1],
    [2, 4],
    [2, 3],
    [4, 4],
  ]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return nearestValidPoint(3, 4, [[3, 4]]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return nearestValidPoint(3, 4, [[2, 3]]);
  ```

  Expected: `-1`

**Hinglish:** Same x ya same y wale point valid hain; Manhattan distance compare karo. Smallest distance ka pehla index, none par -1.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
