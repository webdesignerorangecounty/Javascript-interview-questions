# Can Place N Non-Adjacent Flowers

**Level:** Beginner · **Topics:** Greedy, Arrays

## Task

Return true if `n` new flowers can be planted without two adjacent 1s. Implement `canPlaceFlowers(bed, n)` and export `{ canPlaceFlowers }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/can-place-n-non-adjacent-flowers.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs can-place-n-non-adjacent-flowers starter` from the repository root.
4. Review the [sample solution](../solution/can-place-n-non-adjacent-flowers.cjs) and compare approaches.

## Solution explained

**English:** Scan flowerbed, planting only if current and adjacent positions free; count possible placements.

## Example

```js
[canPlaceFlowers([1, 0, 0, 0, 1], 1), canPlaceFlowers([1, 0, 0, 0, 1], 2)];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function canPlaceFlowers(bed, n) {
  const a = [...bed];
  let cnt = 0;
  for (let i = 0; i < a.length; i++)
    if (
      a[i] === 0 &&
      (i === 0 || a[i - 1] === 0) &&
      (i === a.length - 1 || a[i + 1] === 0)
    ) {
      a[i] = 1;
      cnt++;
    }
  return cnt >= n;
}

module.exports = { canPlaceFlowers };
```

## Fixture contract

- **Standard example case**

  ```js
  return [canPlaceFlowers([1, 0, 0, 0, 1], 1), canPlaceFlowers([1, 0, 0, 0, 1], 2)];
  ```

  Expected: `[true,false]`

- **Alternate test case**

  ```js
  return canPlaceFlowers([0], 1);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return canPlaceFlowers([1], 0);
  ```

  Expected: `true`

**Hinglish:** Empty spot aur neighbors 0/out-of-bound hon toh plant mark. Immediate adjacent future placement prevented.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
