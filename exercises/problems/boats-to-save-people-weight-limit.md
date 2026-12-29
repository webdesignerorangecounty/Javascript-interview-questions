# Boats to Save People (Weight Limit)

**Level:** Intermediate · **Topics:** Greedy, Two Pointers

## Task

Each boat carries max 2 people up to `limit`. Return minimum boats needed. Implement `numRescueBoats(people, limit)` and export `{ numRescueBoats }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/boats-to-save-people-weight-limit.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs boats-to-save-people-weight-limit starter` from the repository root.
4. Review the [sample solution](../solution/boats-to-save-people-weight-limit.cjs) and compare approaches.

## Solution explained

**English:** Sort weights; pair lightest with heaviest if they fit, otherwise seat heaviest alone.

## Example

```js
[
  numRescueBoats([1, 2], 3),
  numRescueBoats([3, 2, 2, 1], 3),
  numRescueBoats([3, 5, 3, 4], 5),
];
```

Expected output:

```text
[1,3,4]
```

## Full sample solution

```js
function numRescueBoats(people, limit) {
  const s = [...people].sort((a, b) => a - b);
  let l = 0,
    r = s.length - 1,
    boats = 0;
  while (l <= r) {
    if (s[l] + s[r] <= limit) l++;
    r--;
    boats++;
  }
  return boats;
}

module.exports = { numRescueBoats };
```

## Fixture contract

- **Standard example case**

  ```js
  return [
    numRescueBoats([1, 2], 3),
    numRescueBoats([3, 2, 2, 1], 3),
    numRescueBoats([3, 5, 3, 4], 5),
  ];
  ```

  Expected: `[1,3,4]`

- **Alternate test case**

  ```js
  return numRescueBoats([2], 3);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return numRescueBoats([2, 2, 2], 4);
  ```

  Expected: `2`

**Hinglish:** Heaviest boat required; lightest allowed ho toh pair and consume both. Every iteration one boat count.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
