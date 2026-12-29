# Minimum Ship Capacity Within D Days

**Level:** Intermediate · **Topics:** Binary Search

## Task

Binary search minimum weight capacity of ship to deliver weights in order within `days`. Implement `shipWithinDays(weights, days)` and export `{ shipWithinDays }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/minimum-ship-capacity-within-d-days.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-ship-capacity-within-d-days starter` from the repository root.
4. Review the [sample solution](../solution/minimum-ship-capacity-within-d-days.cjs) and compare approaches.

## Solution explained

**English:** Binary-search ship capacity; greedily pack ordered weights and count required days.

## Example

```js
shipWithinDays([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5);
```

Expected output:

```text
15
```

## Full sample solution

```js
function shipWithinDays(weights, days) {
  let l = Math.max(...weights),
    r = weights.reduce((a, b) => a + b, 0);
  while (l < r) {
    const m = (l + r) >> 1;
    let d = 1,
      cur = 0;
    for (const w of weights) {
      if (cur + w > m) {
        d++;
        cur = 0;
      }
      cur += w;
    }
    if (d <= days) r = m;
    else l = m + 1;
  }
  return l;
}

module.exports = { shipWithinDays };
```

## Fixture contract

- **Standard example case**

  ```js
  return shipWithinDays([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5);
  ```

  Expected: `15`

- **Alternate test case**

  ```js
  return shipWithinDays([3, 2, 2, 4, 1, 4], 3);
  ```

  Expected: `6`

- **Edge/boundary case**

  ```js
  return shipWithinDays([1, 2, 3], 3);
  ```

  Expected: `3`

**Hinglish:** Capacity mid se sequential weights add, exceed par next day. Required days <=target toh lower capacity try.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
