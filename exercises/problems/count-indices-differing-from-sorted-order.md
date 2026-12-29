# Count Indices Differing From Sorted Order

**Level:** Beginner · **Topics:** Sorting, Arrays

## Task

Count positions where `heights[i]` differs from sorted `heights`. Implement `heightChecker(heights)` and export `{ heightChecker }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-indices-differing-from-sorted-order.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-indices-differing-from-sorted-order starter` from the repository root.
4. Review the [sample solution](../solution/count-indices-differing-from-sorted-order.cjs) and compare approaches.

## Solution explained

**English:** Sort a copy and count positions whose original values differ from sorted arrangement.

## Example

```js
heightChecker([1, 1, 4, 2, 1, 3]);
```

Expected output:

```text
3
```

## Full sample solution

```js
function heightChecker(heights) {
  const s = [...heights].sort((a, b) => a - b);
  let c = 0;
  for (let i = 0; i < heights.length; i++) if (heights[i] !== s[i]) c++;
  return c;
}

module.exports = { heightChecker };
```

## Fixture contract

- **Standard example case**

  ```js
  return heightChecker([1, 1, 4, 2, 1, 3]);
  ```

  Expected: `3`

- **Alternate test case**

  ```js
  return heightChecker([5, 1, 2, 3, 4]);
  ```

  Expected: `5`

- **Edge/boundary case**

  ```js
  return heightChecker([1, 2, 3]);
  ```

  Expected: `0`

**Hinglish:** Expected sorted copy; i par original !== sorted toh mismatch count. Source order intact.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
