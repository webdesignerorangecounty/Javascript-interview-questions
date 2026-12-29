# Top K Frequent Elements

**Level:** Intermediate · **Topics:** Hashing, Sorting

## Task

Return the `k` most frequent elements sorted by frequency descending. Implement `topKFrequent(nums, k)` and export `{ topKFrequent }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/top-k-frequent-elements.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs top-k-frequent-elements starter` from the repository root.
4. Review the [sample solution](../solution/top-k-frequent-elements.cjs) and compare approaches.

## Solution explained

**English:** Count each number, sort frequency entries descending, and take the first k keys.

## Example

```js
topKFrequent([1, 1, 1, 2, 2, 3], 2);
```

Expected output:

```text
[1,2]
```

## Full sample solution

```js
function topKFrequent(nums, k) {
  const freq = new Map();
  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);
  return [...freq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map((e) => e[0]);
}

module.exports = { topKFrequent };
```

## Fixture contract

- **Standard example case**

  ```js
  return topKFrequent([1, 1, 1, 2, 2, 3], 2);
  ```

  Expected: `[1,2]`

- **Alternate test case**

  ```js
  return topKFrequent([1], 1);
  ```

  Expected: `[1]`

- **Edge/boundary case**

  ```js
  return topKFrequent([5, 5, 5, 1, 2, 2], 2);
  ```

  Expected: `[5,2]`

**Hinglish:** Map frequencies count karke highest counts sort karo. First k numbers answer, equal frequency ka tie order contract par.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
