# Minimum Meeting Rooms Required

**Level:** Intermediate · **Topics:** Intervals, Sorting

## Task

Find minimum conference rooms required for overlapping meetings. Implement `minMeetingRooms(intervals)` and export `{ minMeetingRooms }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/minimum-meeting-rooms-required.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-meeting-rooms-required starter` from the repository root.
4. Review the [sample solution](../solution/minimum-meeting-rooms-required.cjs) and compare approaches.

## Solution explained

**English:** Sort start/end times separately; reuse an ended room or allocate another when starts overlap.

## Example

```js
minMeetingRooms([
  [0, 30],
  [5, 10],
  [15, 20],
]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function minMeetingRooms(intervals) {
  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b),
    ends = intervals.map((x) => x[1]).sort((a, b) => a - b);
  let rooms = 0,
    e = 0;
  for (const s of starts) {
    if (s < ends[e]) rooms++;
    else e++;
  }
  return rooms;
}

module.exports = { minMeetingRooms };
```

## Fixture contract

- **Standard example case**

  ```js
  return minMeetingRooms([
    [0, 30],
    [5, 10],
    [15, 20],
  ]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return minMeetingRooms([
    [7, 10],
    [2, 4],
  ]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return minMeetingRooms([]);
  ```

  Expected: `0`

**Hinglish:** Next meeting start earliest existing end se pehle ho toh rooms count badhao; varna ended room reuse.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
