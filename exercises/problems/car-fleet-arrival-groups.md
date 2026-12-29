# Car Fleet Arrival Groups

**Level:** Intermediate · **Topics:** Sorting, Stacks

## Task

Count car fleets arriving at `target` given positions and speeds. Implement `carFleet(target, pos, speed)` and export `{ carFleet }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/car-fleet-arrival-groups.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs car-fleet-arrival-groups starter` from the repository root.
4. Review the [sample solution](../solution/car-fleet-arrival-groups.cjs) and compare approaches.

## Solution explained

**English:** Sort cars by decreasing starting position and compare arrival times to the fleet in front.

## Example

```js
carFleet(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]);
```

Expected output:

```text
3
```

## Full sample solution

```js
function carFleet(target, pos, speed) {
  const cars = pos
    .map((p, i) => [p, (target - p) / speed[i]])
    .sort((a, b) => b[0] - a[0]);
  let fleets = 0,
    slow = 0;
  for (const [, t] of cars)
    if (t > slow) {
      fleets++;
      slow = t;
    }
  return fleets;
}

module.exports = { carFleet };
```

## Fixture contract

- **Standard example case**

  ```js
  return carFleet(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return carFleet(10, [3], [3]);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return carFleet(100, [0, 2, 4], [4, 2, 1]);
  ```

  Expected: `1`

**Hinglish:** Target ke nearest se scan; current arrival time front fleet se late ho toh new fleet, else catch existing.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
