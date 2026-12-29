# Trapping Rain Water

**Level:** Advanced · **Topics:** Two Pointers, Stacks

## Task

Compute total units of rainwater trapped between elevation bars. Implement `trap(height)` and export `{ trap }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/trapping-rain-water.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs trapping-rain-water starter` from the repository root.
4. Review the [sample solution](../solution/trapping-rain-water.cjs) and compare approaches.

## Solution explained

**English:** Advance the smaller boundary while tracking maximum walls on either side and accumulating trapped depth.

## Example

```js
trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]);
```

Expected output:

```text
6
```

## Full sample solution

```js
function trap(height) {
  let l = 0,
    r = height.length - 1,
    lMax = 0,
    rMax = 0,
    water = 0;
  while (l < r) {
    if (height[l] < height[r]) {
      lMax = Math.max(lMax, height[l]);
      water += lMax - height[l++];
    } else {
      rMax = Math.max(rMax, height[r]);
      water += rMax - height[r--];
    }
  }
  return water;
}

module.exports = { trap };
```

## Fixture contract

- **Standard example case**

  ```js
  return trap([0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]);
  ```

  Expected: `6`

- **Alternate test case**

  ```js
  return trap([4, 2, 0, 3, 2, 5]);
  ```

  Expected: `9`

- **Edge/boundary case**

  ```js
  return trap([]);
  ```

  Expected: `0`

**Hinglish:** Left/right boundary max track karo; chhoti side par max-height difference water hai, pointer aage badhao.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
