# Number of Identical Good Pairs

**Level:** Beginner · **Topics:** Hashing, Arrays

## Task

Count pairs `i < j` such that `nums[i] === nums[j]`. Implement `numIdenticalPairs(nums)` and export `{ numIdenticalPairs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/number-of-identical-good-pairs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs number-of-identical-good-pairs starter` from the repository root.
4. Review the [sample solution](../solution/number-of-identical-good-pairs.cjs) and compare approaches.

## Solution explained

**English:** Count equal-value index pairs, either directly or from frequency contributions.

## Example

```js
numIdenticalPairs([1, 2, 3, 1, 1, 3]);
```

Expected output:

```text
4
```

## Full sample solution

```js
function numIdenticalPairs(nums) {
  const m = new Map();
  let ans = 0;
  for (const x of nums) {
    const c = m.get(x) || 0;
    ans += c;
    m.set(x, c + 1);
  }
  return ans;
}

module.exports = { numIdenticalPairs };
```

## Fixture contract

- **Standard example case**

  ```js
  return numIdenticalPairs([1, 2, 3, 1, 1, 3]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return numIdenticalPairs([1, 1, 1, 1]);
  ```

  Expected: `6`

- **Edge/boundary case**

  ```js
  return numIdenticalPairs([1, 2, 3]);
  ```

  Expected: `0`

**Hinglish:** Same value ke prior occurrences jitne naye equal pairs current index se bante hain. Count unordered i<j pairs.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
