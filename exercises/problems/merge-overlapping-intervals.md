# Merge Overlapping Intervals

**Level:** Intermediate · **Topics:** Intervals, Sorting

## Task

Merge all overlapping `[start, end]` intervals and return sorted result. Implement `mergeIntervals(intervals)` and export `{ mergeIntervals }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/merge-overlapping-intervals.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs merge-overlapping-intervals starter` from the repository root.
4. Review the [sample solution](../solution/merge-overlapping-intervals.cjs) and compare approaches.

## Solution explained

**English:** Sort by interval start; merge into the last result if overlapping, otherwise append.

## Example

```js
mergeIntervals([
  [1, 3],
  [2, 6],
  [8, 10],
  [15, 18],
]);
```

Expected output:

```text
[[1,6],[8,10],[15,18]]
```

## Full sample solution

```js
function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  const s = [...intervals].sort((a, b) => a[0] - b[0]);
  const out = [s[0].slice()];
  for (let i = 1; i < s.length; i++) {
    const last = out[out.length - 1];
    if (s[i][0] <= last[1]) last[1] = Math.max(last[1], s[i][1]);
    else out.push(s[i].slice());
  }
  return out;
}

module.exports = { mergeIntervals };
```

## Fixture contract

- **Standard example case**

  ```js
  return mergeIntervals([
    [1, 3],
    [2, 6],
    [8, 10],
    [15, 18],
  ]);
  ```

  Expected: `[[1,6],[8,10],[15,18]]`

- **Alternate test case**

  ```js
  return mergeIntervals([
    [1, 4],
    [4, 5],
  ]);
  ```

  Expected: `[[1,5]]`

- **Edge/boundary case**

  ```js
  return mergeIntervals([]);
  ```

  Expected: `[]`

**Hinglish:** Start time sort karo. Current start last end tak hai toh end maximum se extend, nahi toh naya interval.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
