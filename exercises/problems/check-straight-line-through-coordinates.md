# Check Straight Line Through Coordinates

**Level:** Beginner · **Topics:** Math, Arrays

## Task

Check if all `(x, y)` coordinates lie on the same straight line. Implement `checkStraightLine(c)` and export `{ checkStraightLine }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[checkStraightLine([[1,2],[2,3],[3,4],[4,5]]), checkStraightLine([[1,1],[2,2],[3,4]])];
```
Expected output:

```text
[true,false]
```

## Start

1. Open [starter code](../starter/check-straight-line-through-coordinates.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-straight-line-through-coordinates starter` from the repository root.
4. Review the [sample solution](../solution/check-straight-line-through-coordinates.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [checkStraightLine([[1,2],[2,3],[3,4],[4,5]]), checkStraightLine([[1,1],[2,2],[3,4]])];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return checkStraightLine([[0,0],[0,1],[0,-1]]);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return checkStraightLine([[1,2],[2,5]]);
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
