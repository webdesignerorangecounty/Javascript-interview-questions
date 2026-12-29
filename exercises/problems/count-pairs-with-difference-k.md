# Count Pairs With Difference K

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Count distinct pairs `(a,b)` with `|a-b| == k`. Implement `countKDifference(nums, k)` and export `{ countKDifference }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-pairs-with-difference-k.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-pairs-with-difference-k starter` from the repository root.
4. Review the [sample solution](../solution/count-pairs-with-difference-k.cjs) and compare approaches.

## Solution explained

**English:** Inspect every distinct index pair i<j and count absolute differences equal to k.

## Example

```js
countKDifference([1, 2, 2, 1], 1);
```

Expected output:

```text
4
```

## Full sample solution

```js
function countKDifference(nums, k) {
  let c = 0;
  for (let i = 0; i < nums.length; i++)
    for (let j = i + 1; j < nums.length; j++)
      if (Math.abs(nums[i] - nums[j]) === k) c++;
  return c;
}

module.exports = { countKDifference };
```

## Fixture contract

- **Standard example case**

  ```js
  return countKDifference([1, 2, 2, 1], 1);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return countKDifference([1, 3], 3);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return countKDifference([3, 2, 1, 5, 4], 2);
  ```

  Expected: `3`

**Hinglish:** Nested loop har pair once visit karta hai; abs(nums[i]-nums[j])===k par count++. Quadratic sample solution.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
