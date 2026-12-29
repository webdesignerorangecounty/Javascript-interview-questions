# Count Odd Numbers in Interval Range

**Level:** Beginner · **Topics:** Math

## Task

Count odd integers between inclusive `[low, high]` in O(1). Implement `countOdds(low, high)` and export `{ countOdds }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-odd-numbers-in-interval-range.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-odd-numbers-in-interval-range starter` from the repository root.
4. Review the [sample solution](../solution/count-odd-numbers-in-interval-range.cjs) and compare approaches.

## Solution explained

**English:** Count integers in inclusive interval whose remainder parity is odd, via boundary-aware arithmetic.

## Example

```js
[countOdds(3, 7), countOdds(8, 10)];
```

Expected output:

```text
[3,1]
```

## Full sample solution

```js
function countOdds(low, high) {
  return Math.floor((high + 1) / 2) - Math.floor(low / 2);
}

module.exports = { countOdds };
```

## Fixture contract

- **Standard example case**

  ```js
  return [countOdds(3, 7), countOdds(8, 10)];
  ```

  Expected: `[3,1]`

- **Alternate test case**

  ```js
  return countOdds(1, 1);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return countOdds(2, 2);
  ```

  Expected: `0`

**Hinglish:** Odd values har second integer par hote hain. Low/high bounds include karke odd count calculate.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
