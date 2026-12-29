# Largest Perimeter Triangle

**Level:** Beginner · **Topics:** Greedy, Sorting

## Task

Return largest valid triangle perimeter from 3 side lengths, or 0. Implement `largestPerimeter(nums)` and export `{ largestPerimeter }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/largest-perimeter-triangle.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs largest-perimeter-triangle starter` from the repository root.
4. Review the [sample solution](../solution/largest-perimeter-triangle.cjs) and compare approaches.

## Solution explained

**English:** Sort side lengths descending and find first triple satisfying triangle inequality; return its perimeter.

## Example

```js
[largestPerimeter([2, 1, 2]), largestPerimeter([1, 2, 1, 10])];
```

Expected output:

```text
[5,0]
```

## Full sample solution

```js
function largestPerimeter(nums) {
  const s = [...nums].sort((a, b) => b - a);
  for (let i = 0; i < s.length - 2; i++)
    if (s[i] < s[i + 1] + s[i + 2]) return s[i] + s[i + 1] + s[i + 2];
  return 0;
}

module.exports = { largestPerimeter };
```

## Fixture contract

- **Standard example case**

  ```js
  return [largestPerimeter([2, 1, 2]), largestPerimeter([1, 2, 1, 10])];
  ```

  Expected: `[5,0]`

- **Alternate test case**

  ```js
  return largestPerimeter([3, 6, 2, 3]);
  ```

  Expected: `8`

- **Edge/boundary case**

  ```js
  return largestPerimeter([1, 1, 2]);
  ```

  Expected: `0`

**Hinglish:** Largest sides se try karo; smaller two sum > largest ho toh valid triangle. First valid descending triple ka sum maximum perimeter.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
