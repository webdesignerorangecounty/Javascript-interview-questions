# Fruit Into Baskets (At Most 2 Types)

**Level:** Intermediate · **Topics:** Sliding Window, Hashing

## Task

Find longest contiguous subarray containing at most 2 distinct values. Implement `totalFruit(fruits)` and export `{ totalFruit }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/fruit-into-baskets-at-most-2-types.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs fruit-into-baskets-at-most-2-types starter` from the repository root.
4. Review the [sample solution](../solution/fruit-into-baskets-at-most-2-types.cjs) and compare approaches.

## Solution explained

**English:** Keep a sliding window with counts of at most two value types, removing from left on third type.

## Example

```js
totalFruit([1, 2, 3, 2, 2]);
```

Expected output:

```text
4
```

## Full sample solution

```js
function totalFruit(fruits) {
  const map = new Map();
  let l = 0,
    best = 0;
  for (let r = 0; r < fruits.length; r++) {
    map.set(fruits[r], (map.get(fruits[r]) || 0) + 1);
    while (map.size > 2) {
      const v = fruits[l++];
      map.set(v, map.get(v) - 1);
      if (!map.get(v)) map.delete(v);
    }
    best = Math.max(best, r - l + 1);
  }
  return best;
}

module.exports = { totalFruit };
```

## Fixture contract

- **Standard example case**

  ```js
  return totalFruit([1, 2, 3, 2, 2]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return totalFruit([0, 1, 2, 2]);
  ```

  Expected: `3`

- **Edge/boundary case**

  ```js
  return totalFruit([1]);
  ```

  Expected: `1`

**Hinglish:** Fruit types frequency Map; third unique aaye toh left shrink until only two. Largest valid length.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
