# Shuffle Array `[x1..xn, y1..yn]` Interleaved

**Level:** Beginner · **Topics:** Arrays

## Task

Interleave first half and second half `[x1, y1, x2, y2, ...]`. Implement `shufflePairs(nums, n)` and export `{ shufflePairs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/shuffle-array-x1-xn-y1-yn-interleaved.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs shuffle-array-x1-xn-y1-yn-interleaved starter` from the repository root.
4. Review the [sample solution](../solution/shuffle-array-x1-xn-y1-yn-interleaved.cjs) and compare approaches.

## Solution explained

**English:** Interleave corresponding elements of first and second halves.

## Example

```js
shufflePairs([2, 5, 1, 3, 4, 7], 3);
```

Expected output:

```text
[2,3,5,4,1,7]
```

## Full sample solution

```js
function shufflePairs(nums, n) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(nums[i], nums[i + n]);
  return out;
}

module.exports = { shufflePairs };
```

## Fixture contract

- **Standard example case**

  ```js
  return shufflePairs([2, 5, 1, 3, 4, 7], 3);
  ```

  Expected: `[2,3,5,4,1,7]`

- **Alternate test case**

  ```js
  return shufflePairs([1, 2, 3, 4, 4, 3, 2, 1], 4);
  ```

  Expected: `[1,4,2,3,3,2,4,1]`

- **Edge/boundary case**

  ```js
  return shufflePairs([1, 1], 1);
  ```

  Expected: `[1,1]`

**Hinglish:** i from 0..n-1, x_i aur nums[i+n] push. x1..xn,y1..yn se alternating pairs.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
