# Maximum Units on a Truck (Greedy)

**Level:** Beginner · **Topics:** Greedy, Sorting

## Task

Given `[boxes, unitsPerBox]`, pick up to `truckSize` boxes maximizing total units. Implement `maximumUnits(boxTypes, truckSize)` and export `{ maximumUnits }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
maximumUnits([[1,3],[2,2],[3,1]], 4);
```
Expected output:

```text
8
```

## Start

1. Open [starter code](../starter/maximum-units-on-a-truck-greedy.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-units-on-a-truck-greedy starter` from the repository root.
4. Review the [sample solution](../solution/maximum-units-on-a-truck-greedy.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return maximumUnits([[1,3],[2,2],[3,1]], 4);
  ```

  Expected: `8`

- **Alternate test case**

  ```js
  return maximumUnits([[5,10],[2,5],[4,7],[3,9]], 10);
  ```

  Expected: `91`

- **Edge/boundary case**

  ```js
  return maximumUnits([], 5);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
