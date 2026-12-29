# Can Attend All Meetings

**Level:** Beginner · **Topics:** Intervals, Sorting

## Task

Return true if no two `[start, end]` meeting intervals overlap. Implement `canAttendMeetings(intervals)` and export `{ canAttendMeetings }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/can-attend-all-meetings.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs can-attend-all-meetings starter` from the repository root.
4. Review the [sample solution](../solution/can-attend-all-meetings.cjs) and compare approaches.

## Solution explained

**English:** Sort meetings by start and check each adjacent pair for overlapping end/start times.

## Example

```js
canAttendMeetings([
  [0, 30],
  [5, 10],
  [15, 20],
]);
```

Expected output:

```text
false
```

## Full sample solution

```js
function canAttendMeetings(intervals) {
  const s = [...intervals].sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < s.length; i++) if (s[i][0] < s[i - 1][1]) return false;
  return true;
}

module.exports = { canAttendMeetings };
```

## Fixture contract

- **Standard example case**

  ```js
  return canAttendMeetings([
    [0, 30],
    [5, 10],
    [15, 20],
  ]);
  ```

  Expected: `false`

- **Alternate test case**

  ```js
  return canAttendMeetings([
    [7, 10],
    [2, 4],
  ]);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return canAttendMeetings([]);
  ```

  Expected: `true`

**Hinglish:** Meetings start order mein, previous end current start se bada toh attend impossible. Touching endpoints allowed.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
