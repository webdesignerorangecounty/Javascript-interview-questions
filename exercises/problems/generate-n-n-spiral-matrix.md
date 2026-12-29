# Generate N×N Spiral Matrix

**Level:** Intermediate · **Topics:** Matrix

## Task

Fill an n×n matrix with integers `1..n^2` in clockwise spiral order. Implement `generateSpiral(n)` and export `{ generateSpiral }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/generate-n-n-spiral-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs generate-n-n-spiral-matrix starter` from the repository root.
4. Review the [sample solution](../solution/generate-n-n-spiral-matrix.cjs) and compare approaches.

## Solution explained

**English:** Fill square cells in clockwise boundary order while incrementing the next number.

## Example

```js
generateSpiral(3);
```

Expected output:

```text
[[1,2,3],[8,9,4],[7,6,5]]
```

## Full sample solution

```js
function generateSpiral(n) {
  const m = Array.from({ length: n }, () => new Array(n).fill(0));
  let top = 0,
    bot = n - 1,
    left = 0,
    right = n - 1,
    v = 1;
  while (top <= bot && left <= right) {
    for (let c = left; c <= right; c++) m[top][c] = v++;
    top++;
    for (let r = top; r <= bot; r++) m[r][right] = v++;
    right--;
    for (let c = right; c >= left; c--) m[bot][c] = v++;
    bot--;
    for (let r = bot; r >= top; r--) m[r][left] = v++;
    left++;
  }
  return m;
}

module.exports = { generateSpiral };
```

## Fixture contract

- **Standard example case**

  ```js
  return generateSpiral(3);
  ```

  Expected: `[[1,2,3],[8,9,4],[7,6,5]]`

- **Alternate test case**

  ```js
  return generateSpiral(1);
  ```

  Expected: `[[1]]`

- **Edge/boundary case**

  ```js
  return generateSpiral(2);
  ```

  Expected: `[[1,2],[4,3]]`

**Hinglish:** 1 se n*n tak values top, right, bottom reverse aur left reverse mein fill karo. Har side ke baad boundary shrink karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
