# Container With Most Water

**Level:** Intermediate · **Topics:** Two Pointers, Arrays

## Task

Maximize area formed by two vertical lines and the x-axis. Implement `maxArea(height)` and export `{ maxArea }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/container-with-most-water.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs container-with-most-water starter` from the repository root.
4. Review the [sample solution](../solution/container-with-most-water.cjs) and compare approaches.

## Solution explained

**English:** Evaluate the two-endpoint area, then move the smaller height inward because it limits capacity.

## Example

```js
maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]);
```

Expected output:

```text
49
```

## Full sample solution

```js
function maxArea(height) {
  let l = 0,
    r = height.length - 1,
    best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++;
    else r--;
  }
  return best;
}

module.exports = { maxArea };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]);
  ```

  Expected: `49`

- **Alternate test case**

  ```js
  return maxArea([1, 1]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return maxArea([4, 3, 2, 1, 4]);
  ```

  Expected: `16`

**Hinglish:** Left-right height ka minimum times width area hai. Chhoti height wala pointer move karke maximum search karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
