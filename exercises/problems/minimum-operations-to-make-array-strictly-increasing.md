# Minimum Operations to Make Array Strictly Increasing

**Level:** Beginner · **Topics:** Greedy, Arrays

## Task

Return min increments (+1) needed so `nums[i] > nums[i-1]`. Implement `minOperationsInc(nums)` and export `{ minOperationsInc }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/minimum-operations-to-make-array-strictly-increasing.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-operations-to-make-array-strictly-increasing starter` from the repository root.
4. Review the [sample solution](../solution/minimum-operations-to-make-array-strictly-increasing.cjs) and compare approaches.

## Solution explained

**English:** Ensure each next value is at least previous+1; add required increments and track adjusted value.

## Example

```js
minOperationsInc([1, 1, 1]);
```

Expected output:

```text
3
```

## Full sample solution

```js
function minOperationsInc(nums) {
  let ops = 0,
    prev = -Infinity;
  for (const n of nums) {
    if (n <= prev) {
      const nxt = prev + 1;
      ops += nxt - n;
      prev = nxt;
    } else prev = n;
  }
  return ops;
}

module.exports = { minOperationsInc };
```

## Fixture contract

- **Standard example case**

  ```js
  return minOperationsInc([1, 1, 1]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return minOperationsInc([1, 5, 2, 4, 1]);
  ```

  Expected: `14`

- **Edge/boundary case**

  ```js
  return minOperationsInc([8]);
  ```

  Expected: `0`

**Hinglish:** Strict increasing means current>previous. Nahi toh current ko prev+1 tak badhao, difference operations count.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
