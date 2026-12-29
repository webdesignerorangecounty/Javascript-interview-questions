# Longest Consecutive Sequence

**Level:** Intermediate · **Topics:** Hashing, Arrays

## Task

Find length of longest consecutive integer sequence in O(n). Implement `longestConsecutive(nums)` and export `{ longestConsecutive }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/longest-consecutive-sequence.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs longest-consecutive-sequence starter` from the repository root.
4. Review the [sample solution](../solution/longest-consecutive-sequence.cjs) and compare approaches.

## Solution explained

**English:** Put values in a Set; explore runs only from numbers without a predecessor.

## Example

```js
longestConsecutive([100, 4, 200, 1, 3, 2]);
```

Expected output:

```text
4
```

## Full sample solution

```js
function longestConsecutive(nums) {
  const set = new Set(nums);
  let best = 0;
  for (const n of set) {
    if (!set.has(n - 1)) {
      let cur = n,
        len = 1;
      while (set.has(cur + 1)) {
        cur++;
        len++;
      }
      best = Math.max(best, len);
    }
  }
  return best;
}

module.exports = { longestConsecutive };
```

## Fixture contract

- **Standard example case**

  ```js
  return longestConsecutive([100, 4, 200, 1, 3, 2]);
  ```

  Expected: `4`

- **Alternate test case**

  ```js
  return longestConsecutive([]);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]);
  ```

  Expected: `9`

**Hinglish:** Jiska n-1 absent hai wahi sequence start hai. n+1 consecutive check until missing; longest length track.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
