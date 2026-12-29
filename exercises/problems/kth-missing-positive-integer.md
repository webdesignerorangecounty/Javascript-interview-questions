# Kth Missing Positive Integer

**Level:** Intermediate · **Topics:** Binary Search, Arrays

## Task

Find the `k`th missing positive integer not present in sorted array. Implement `findKthPositive(arr, k)` and export `{ findKthPositive }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/kth-missing-positive-integer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs kth-missing-positive-integer starter` from the repository root.
4. Review the [sample solution](../solution/kth-missing-positive-integer.cjs) and compare approaches.

## Solution explained

**English:** Binary-search using arr[i]-(i+1) as the number of missing integers before that index; return lower bound plus k.

## Example

```js
[findKthPositive([2, 3, 4, 7, 11], 5), findKthPositive([1, 2, 3, 4], 2)];
```

Expected output:

```text
[9,6]
```

## Full sample solution

```js
function findKthPositive(arr, k) {
  let l = 0,
    r = arr.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (arr[m] - (m + 1) < k) l = m + 1;
    else r = m - 1;
  }
  return l + k;
}

module.exports = { findKthPositive };
```

## Fixture contract

- **Standard example case**

  ```js
  return [findKthPositive([2, 3, 4, 7, 11], 5), findKthPositive([1, 2, 3, 4], 2)];
  ```

  Expected: `[9,6]`

- **Alternate test case**

  ```js
  return findKthPositive([5, 6, 7], 2);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return findKthPositive([1], 1);
  ```

  Expected: `2`

**Hinglish:** Sorted positive array mein index i tak missing count arr[i]-i-1. Binary search pehla missing-count >=k, final l+k answer.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
