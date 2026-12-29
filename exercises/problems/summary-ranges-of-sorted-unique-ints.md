# Summary Ranges of Sorted Unique Ints

**Level:** Intermediate · **Topics:** Arrays, Intervals

## Task

Format consecutive integer runs as `['a->b', 'c']`. Implement `summaryRanges(nums)` and export `{ summaryRanges }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/summary-ranges-of-sorted-unique-ints.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs summary-ranges-of-sorted-unique-ints starter` from the repository root.
4. Review the [sample solution](../solution/summary-ranges-of-sorted-unique-ints.cjs) and compare approaches.

## Solution explained

**English:** Group runs of adjacent integers and express singleton or start-to-end strings.

## Example

```js
summaryRanges([0, 1, 2, 4, 5, 7]);
```

Expected output:

```text
["0->2","4->5","7"]
```

## Full sample solution

```js
function summaryRanges(nums) {
  const out = [];
  for (let i = 0; i < nums.length; i++) {
    const start = nums[i];
    while (i + 1 < nums.length && nums[i + 1] === nums[i] + 1) i++;
    out.push(start === nums[i] ? String(start) : start + '->' + nums[i]);
  }
  return out;
}

module.exports = { summaryRanges };
```

## Fixture contract

- **Standard example case**

  ```js
  return summaryRanges([0, 1, 2, 4, 5, 7]);
  ```

  Expected: `["0->2","4->5","7"]`

- **Alternate test case**

  ```js
  return summaryRanges([]);
  ```

  Expected: `[]`

- **Edge/boundary case**

  ```js
  return summaryRanges([0, 2, 3, 4, 6, 8, 9]);
  ```

  Expected: `["0","2->4","6","8->9"]`

**Hinglish:** Sorted unique ints mein current previous+1 ho toh range continue. Gap par range format 'a->b' ya single number.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
