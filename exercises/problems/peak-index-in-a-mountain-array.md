# Peak Index in a Mountain Array

**Level:** Beginner · **Topics:** Binary Search

## Task

Return peak index `i` of strictly increasing-then-decreasing array. Implement `peakIndexInMountain(arr)` and export `{ peakIndexInMountain }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/peak-index-in-a-mountain-array.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs peak-index-in-a-mountain-array starter` from the repository root.
4. Review the [sample solution](../solution/peak-index-in-a-mountain-array.cjs) and compare approaches.

## Solution explained

**English:** Binary-search the rising and falling sides to locate mountain peak.

## Example

```js
peakIndexInMountain([0, 2, 1, 0]);
```

Expected output:

```text
1
```

## Full sample solution

```js
function peakIndexInMountain(arr) {
  let l = 0,
    r = arr.length - 1;
  while (l < r) {
    const m = (l + r) >> 1;
    if (arr[m] < arr[m + 1]) l = m + 1;
    else r = m;
  }
  return l;
}

module.exports = { peakIndexInMountain };
```

## Fixture contract

- **Standard example case**

  ```js
  return peakIndexInMountain([0, 2, 1, 0]);
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return peakIndexInMountain([0, 10, 5, 2]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return peakIndexInMountain([0, 1, 2, 0]);
  ```

  Expected: `2`

**Hinglish:** Mid value next se smaller toh uphill -> right. Else downhill -> left incl mid. Meet at maximum.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
