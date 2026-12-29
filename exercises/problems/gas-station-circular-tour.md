# Gas Station Circular Tour

**Level:** Intermediate · **Topics:** Greedy, Arrays

## Task

Find starting gas station index to complete circular route, or `-1`. Implement `canCompleteCircuit(gas, cost)` and export `{ canCompleteCircuit }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/gas-station-circular-tour.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs gas-station-circular-tour starter` from the repository root.
4. Review the [sample solution](../solution/gas-station-circular-tour.cjs) and compare approaches.

## Solution explained

**English:** Track total net gas and current suffix tank; reset candidate after deficit, return start if total nonnegative.

## Example

```js
canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]);
```

Expected output:

```text
3
```

## Full sample solution

```js
function canCompleteCircuit(gas, cost) {
  let tot = 0,
    cur = 0,
    start = 0;
  for (let i = 0; i < gas.length; i++) {
    const diff = gas[i] - cost[i];
    tot += diff;
    cur += diff;
    if (cur < 0) {
      start = i + 1;
      cur = 0;
    }
  }
  return tot >= 0 ? start : -1;
}

module.exports = { canCompleteCircuit };
```

## Fixture contract

- **Standard example case**

  ```js
  return canCompleteCircuit([1, 2, 3, 4, 5], [3, 4, 5, 1, 2]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return canCompleteCircuit([2, 3, 4], [3, 4, 3]);
  ```

  Expected: `-1`

- **Edge/boundary case**

  ```js
  return canCompleteCircuit([5], [4]);
  ```

  Expected: `0`

**Hinglish:** Current segment gas-cost negative ho toh us segment se start impossible; next station candidate. Overall total>=0 required.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
