# Largest Rectangle in Histogram

**Level:** Advanced · **Topics:** Stacks, Arrays

## Task

Find maximum rectangular area under histogram bar heights. Implement `largestRectangleArea(heights)` and export `{ largestRectangleArea }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/largest-rectangle-in-histogram.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs largest-rectangle-in-histogram starter` from the repository root.
4. Review the [sample solution](../solution/largest-rectangle-in-histogram.cjs) and compare approaches.

## Solution explained

**English:** Maintain increasing heights stack; when a shorter bar arrives, pop and calculate maximal width.

## Example

```js
largestRectangleArea([2, 1, 5, 6, 2, 3]);
```

Expected output:

```text
10
```

## Full sample solution

```js
function largestRectangleArea(heights) {
  const st = [-1];
  let max = 0;
  for (let i = 0; i <= heights.length; i++) {
    const h = i === heights.length ? 0 : heights[i];
    while (st.length > 1 && heights[st[st.length - 1]] > h) {
      const ht = heights[st.pop()];
      max = Math.max(max, ht * (i - st[st.length - 1] - 1));
    }
    st.push(i);
  }
  return max;
}

module.exports = { largestRectangleArea };
```

## Fixture contract

- **Standard example case**

  ```js
  return largestRectangleArea([2, 1, 5, 6, 2, 3]);
  ```

  Expected: `10`

- **Alternate test case**

  ```js
  return largestRectangleArea([2, 4]);
  ```

  Expected: `4`

- **Edge/boundary case**

  ```js
  return largestRectangleArea([5]);
  ```

  Expected: `5`

**Hinglish:** Shorter bar par higher bars pop karo; current aur new stack top ke gap se width. End sentinel all remaining pop.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
