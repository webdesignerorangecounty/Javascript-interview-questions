# Median of Two Sorted Arrays

**Level:** Advanced · **Topics:** Binary Search, Arrays

## Task

Find median of two sorted arrays cleanly. Implement `findMedianSortedArrays(a, b)` and export `{ findMedianSortedArrays }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/median-of-two-sorted-arrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs median-of-two-sorted-arrays starter` from the repository root.
4. Review the [sample solution](../solution/median-of-two-sorted-arrays.cjs) and compare approaches.

## Solution explained

**English:** Binary-search partition of the shorter array until left-side maxima do not exceed right-side minima.

## Example

```js
findMedianSortedArrays([1, 3], [2]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function findMedianSortedArrays(a, b) {
  if (a.length > b.length) [a, b] = [b, a];
  const m = a.length,
    n = b.length;
  let l = 0,
    r = m;
  while (l <= r) {
    const i = (l + r) >> 1,
      j = Math.floor((m + n + 1) / 2) - i;
    const aL = i === 0 ? -Infinity : a[i - 1],
      aR = i === m ? Infinity : a[i];
    const bL = j === 0 ? -Infinity : b[j - 1],
      bR = j === n ? Infinity : b[j];
    if (aL <= bR && bL <= aR)
      return (m + n) % 2
        ? Math.max(aL, bL)
        : (Math.max(aL, bL) + Math.min(aR, bR)) / 2;
    if (aL > bR) r = i - 1;
    else l = i + 1;
  }
  return 0;
}

module.exports = { findMedianSortedArrays };
```

## Fixture contract

- **Standard example case**

  ```js
  return findMedianSortedArrays([1, 3], [2]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return findMedianSortedArrays([1, 2], [3, 4]);
  ```

  Expected: `2.5`

- **Edge/boundary case**

  ```js
  return findMedianSortedArrays([], [5]);
  ```

  Expected: `5`

**Hinglish:** Shorter sorted array partition search aur combined half size se second partition. Odd max-left, even average boundary values.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
