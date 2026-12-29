# Sort Array By Even-Odd Parity

**Level:** Beginner · **Topics:** Two Pointers, Arrays

## Task

Move all even integers before all odd integers. Implement `sortArrayByParity(nums)` and export `{ sortArrayByParity }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/sort-array-by-even-odd-parity.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sort-array-by-even-odd-parity starter` from the repository root.
4. Review the [sample solution](../solution/sort-array-by-even-odd-parity.cjs) and compare approaches.

## Solution explained

**English:** Group evens and odds so evens appear first, retaining appropriate group-order contract.

## Example

```js
sortArrayByParity([3, 1, 2, 4]);
```

Expected output:

```text
[2,4,3,1]
```

## Full sample solution

```js
function sortArrayByParity(nums) {
  return [...nums.filter((x) => x % 2 === 0), ...nums.filter((x) => x % 2 !== 0)];
}

module.exports = { sortArrayByParity };
```

## Fixture contract

- **Standard example case**

  ```js
  return sortArrayByParity([3, 1, 2, 4]);
  ```

  Expected: `[2,4,3,1]`

- **Alternate test case**

  ```js
  return sortArrayByParity([0]);
  ```

  Expected: `[0]`

- **Edge/boundary case**

  ```js
  return sortArrayByParity([1, 3]);
  ```

  Expected: `[1,3]`

**Hinglish:** Parity check n%2===0. Evens first, odds afterward; sorting by value required nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
