# Min Difference Between Highest and Lowest of K Scores

**Level:** Beginner · **Topics:** Sliding Window, Sorting

## Task

Pick `k` scores minimizing `max - min` difference. Implement `minimumDifferenceK(nums, k)` and export `{ minimumDifferenceK }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/min-difference-between-highest-and-lowest-of-k-scores.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs min-difference-between-highest-and-lowest-of-k-scores starter` from the repository root.
4. Review the [sample solution](../solution/min-difference-between-highest-and-lowest-of-k-scores.cjs) and compare approaches.

## Solution explained

**English:** Sort scores and minimize s[i+k-1]-s[i] over every k-sized sorted window.

## Example

```js
[minimumDifferenceK([90], 1), minimumDifferenceK([9, 4, 1, 7], 2)];
```

Expected output:

```text
[0,2]
```

## Full sample solution

```js
function minimumDifferenceK(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  let best = Infinity;
  for (let i = 0; i <= s.length - k; i++)
    best = Math.min(best, s[i + k - 1] - s[i]);
  return best === Infinity ? 0 : best;
}

module.exports = { minimumDifferenceK };
```

## Fixture contract

- **Standard example case**

  ```js
  return [minimumDifferenceK([90], 1), minimumDifferenceK([9, 4, 1, 7], 2)];
  ```

  Expected: `[0,2]`

- **Alternate test case**

  ```js
  return minimumDifferenceK([1, 2, 5, 6], 2);
  ```

  Expected: `1`

- **Edge/boundary case**

  ```js
  return minimumDifferenceK([1, 10], 2);
  ```

  Expected: `9`

**Hinglish:** Sorted array ke k consecutive scores lo aur highest-lowest gap calculate karo. Sab windows mein minimum difference answer.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
