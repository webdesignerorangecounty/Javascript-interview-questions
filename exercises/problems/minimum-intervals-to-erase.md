# Minimum Intervals to Erase

**Level:** Intermediate · **Topics:** Intervals, Greedy

## Task

Return minimum number of intervals to remove so rest do not overlap. Implement `eraseOverlap(intervals)` and export `{ eraseOverlap }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/minimum-intervals-to-erase.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-intervals-to-erase starter` from the repository root.
4. Review the [sample solution](../solution/minimum-intervals-to-erase.cjs) and compare approaches.

## Solution explained

**English:** Choose intervals by earliest end; count those overlapping the current selected end.

## Example

```js
eraseOverlap([
  [1, 2],
  [2, 3],
  [3, 4],
  [1, 3],
]);
```

Expected output:

```text
1
```

## Full sample solution

```js
function eraseOverlap(intervals) {
  if (!intervals.length) return 0;
  const s = [...intervals].sort((a, b) => a[1] - b[1]);
  let end = s[0][1],
    drop = 0;
  for (let i = 1; i < s.length; i++) {
    if (s[i][0] < end) drop++;
    else end = s[i][1];
  }
  return drop;
}

module.exports = { eraseOverlap };
```

## Fixture contract

- **Standard example case**

  ```js
  return eraseOverlap([
    [1, 2],
    [2, 3],
    [3, 4],
    [1, 3],
  ]);
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return eraseOverlap([
    [1, 2],
    [1, 2],
    [1, 2],
  ]);
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return eraseOverlap([
    [1, 2],
    [2, 3],
  ]);
  ```

  Expected: `0`

**Hinglish:** End time sort se maximum nonoverlapping intervals keep karte hain. Start<last end ho toh remove count++.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
