# Find Highest Altitude Prefix Max

**Level:** Beginner · **Topics:** Prefix Sum, Arrays

## Task

Given net altitude gains starting from `0`, return highest reached altitude. Implement `largestAltitude(gain)` and export `{ largestAltitude }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
largestAltitude([-5,1,5,0,-7]);
```
Expected output:

```text
1
```

## Start

1. Open [starter code](../starter/find-highest-altitude-prefix-max.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-highest-altitude-prefix-max starter` from the repository root.
4. Review the [sample solution](../solution/find-highest-altitude-prefix-max.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return largestAltitude([-5,1,5,0,-7]);
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return largestAltitude([-4,-3,-2,-1,4,3,2]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return largestAltitude([]);
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
