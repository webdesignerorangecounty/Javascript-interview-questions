# Binary Search Index Finder

**Level:** Beginner · **Topics:** Arrays, Searching

## Task

Implement `binarySearch(arr, target)` and export `{ binarySearch }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/binary-search-index-finder.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs binary-search-index-finder starter` from the repository root.
4. Review the [sample solution](../solution/binary-search-index-finder.cjs) and compare approaches.

## Solution explained

**English:** Binary-search sorted values, narrowing left or right until target is found or bounds cross.

## Example

```js
binarySearch([1, 3, 5, 7, 9], 7);
```

Expected output:

```text
3
```

## Full sample solution

```js
function binarySearch(arr, target) {
  let l = 0,
    r = arr.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (arr[m] === target) return m;
    if (arr[m] < target) l = m + 1;
    else r = m - 1;
  }
  return -1;
}

module.exports = { binarySearch };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return binarySearch([1, 3, 5, 7, 9], 7);
  ```

  Expected: `3`

- **Handles alternate/edge case**

  ```js
  return binarySearch([1, 3, 5], 4);
  ```

  Expected: `-1`

- **Handles minimal/empty case**

  ```js
  return binarySearch([], 1);
  ```

  Expected: `-1`

**Hinglish:** Mid compare, smaller target left aur bigger right. Match index, no match -1.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
