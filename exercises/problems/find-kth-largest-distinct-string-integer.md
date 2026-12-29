# Maximum Difference Between Observed Frequencies

**Level:** Beginner · **Topics:** Arrays, Sorting

## Task

Return the maximum observed frequency minus the minimum observed frequency (zero for an empty array). Implement maxMinFreqDiff(nums).

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/find-kth-largest-distinct-string-integer.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs find-kth-largest-distinct-string-integer starter` from the repository root.
4. Review the [sample solution](../solution/find-kth-largest-distinct-string-integer.cjs) and compare approaches.

## Solution explained

**English:** Count number frequencies and subtract the minimum observed frequency from the maximum.

## Example

```js
maxMinFreqDiff([1, 1, 1, 2, 2, 3]);
```

Expected output:

```text
2
```

## Full sample solution

```js
function maxMinFreqDiff(nums) {
  if (!nums.length) return 0;
  const m = new Map();
  for (const n of nums) m.set(n, (m.get(n) || 0) + 1);
  const vals = [...m.values()];
  return Math.max(...vals) - Math.min(...vals);
}

module.exports = { maxMinFreqDiff };
```

## Fixture contract

- **Standard example case**

  ```js
  return maxMinFreqDiff([1, 1, 1, 2, 2, 3]);
  ```

  Expected: `2`

- **Alternate test case**

  ```js
  return maxMinFreqDiff([5, 5]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return maxMinFreqDiff([]);
  ```

  Expected: `0`

**Hinglish:** Map mein frequencies count karo, highest count minus lowest observed count return. Empty array par zero.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
