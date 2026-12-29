# Sort Integers by Number of 1 Bits

**Level:** Beginner · **Topics:** Bit Manipulation, Sorting

## Task

Sort array ascending by popcount (`1` bits), breaking ties numerically. Implement `sortByBits(arr)` and export `{ sortByBits }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
sortByBits([0,1,2,3,4,5,6,7,8]);
```
Expected output:

```text
[0,1,2,4,8,3,5,6,7]
```

## Start

1. Open [starter code](../starter/sort-integers-by-number-of-1-bits.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sort-integers-by-number-of-1-bits starter` from the repository root.
4. Review the [sample solution](../solution/sort-integers-by-number-of-1-bits.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return sortByBits([0,1,2,3,4,5,6,7,8]);
  ```

  Expected: `[0,1,2,4,8,3,5,6,7]`

- **Alternate test case**

  ```js
  return sortByBits([1024,512,256,128]);
  ```

  Expected: `[128,256,512,1024]`

- **Edge/boundary case**

  ```js
  return sortByBits([]);
  ```

  Expected: `[]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
