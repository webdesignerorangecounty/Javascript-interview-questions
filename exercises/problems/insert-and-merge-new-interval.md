# Insert and Merge New Interval

**Level:** Intermediate · **Topics:** Intervals, Arrays

## Task

Insert `newInterval` into sorted non-overlapping `intervals` and merge. Implement `insertInterval(intervals, iv)` and export `{ insertInterval }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/insert-and-merge-new-interval.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs insert-and-merge-new-interval starter` from the repository root.
4. Review the [sample solution](../solution/insert-and-merge-new-interval.cjs) and compare approaches.

## Solution explained

**English:** Copy intervals ending before new one; merge overlapping intervals and append remaining ones.

## Example

```js
insertInterval(
  [
    [1, 3],
    [6, 9],
  ],
  [2, 5]
);
```

Expected output:

```text
[[1,5],[6,9]]
```

## Full sample solution

```js
function insertInterval(intervals, iv) {
  const out = [];
  let i = 0,
    [s, e] = iv;
  while (i < intervals.length && intervals[i][1] < s) out.push(intervals[i++]);
  while (i < intervals.length && intervals[i][0] <= e) {
    s = Math.min(s, intervals[i][0]);
    e = Math.max(e, intervals[i][1]);
    i++;
  }
  out.push([s, e]);
  while (i < intervals.length) out.push(intervals[i++]);
  return out;
}

module.exports = { insertInterval };
```

## Fixture contract

- **Standard example case**

  ```js
  return insertInterval(
    [
      [1, 3],
      [6, 9],
    ],
    [2, 5]
  );
  ```

  Expected: `[[1,5],[6,9]]`

- **Alternate test case**

  ```js
  return insertInterval([], [5, 7]);
  ```

  Expected: `[[5,7]]`

- **Edge/boundary case**

  ```js
  return insertInterval(
    [
      [1, 2],
      [3, 5],
    ],
    [6, 8]
  );
  ```

  Expected: `[[1,2],[3,5],[6,8]]`

**Hinglish:** New interval se pehle disjoint copy, overlap start/end expand, phir merged aur later intervals append.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
