# Generate N×N Spiral Matrix

**Level:** Intermediate · **Topics:** Matrix

## Task

Fill an n×n matrix with integers `1..n^2` in clockwise spiral order. Implement `generateSpiral(n)` and export `{ generateSpiral }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
generateSpiral(3);
```
Expected output:

```text
[[1,2,3],[8,9,4],[7,6,5]]
```

## Start

1. Open [starter code](../starter/generate-n-n-spiral-matrix.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs generate-n-n-spiral-matrix starter` from the repository root.
4. Review the [sample solution](../solution/generate-n-n-spiral-matrix.cjs) and compare approaches.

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

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
