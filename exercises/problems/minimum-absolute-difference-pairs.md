# Minimum Absolute Difference Pairs

**Level:** Beginner · **Topics:** Sorting, Arrays

## Task

Find all sorted pairs `[a, b]` sharing the minimum absolute difference. Implement `minimumAbsDifference(arr)` and export `{ minimumAbsDifference }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/minimum-absolute-difference-pairs.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs minimum-absolute-difference-pairs starter` from the repository root.
4. Review the [sample solution](../solution/minimum-absolute-difference-pairs.cjs) and compare approaches.

## Solution explained

**English:** Sort values, find minimum adjacent gap and return all adjacent pairs attaining it.

## Example

```js
minimumAbsDifference([4, 2, 1, 3]);
```

Expected output:

```text
[[1,2],[2,3],[3,4]]
```

## Full sample solution

```js
function minimumAbsDifference(arr) {
  const s = [...arr].sort((a, b) => a - b);
  let min = Infinity,
    out = [];
  for (let i = 1; i < s.length; i++) {
    const d = s[i] - s[i - 1];
    if (d < min) {
      min = d;
      out = [[s[i - 1], s[i]]];
    } else if (d === min) out.push([s[i - 1], s[i]]);
  }
  return out;
}

module.exports = { minimumAbsDifference };
```

## Fixture contract

- **Standard example case**

  ```js
  return minimumAbsDifference([4, 2, 1, 3]);
  ```

  Expected: `[[1,2],[2,3],[3,4]]`

- **Alternate test case**

  ```js
  return minimumAbsDifference([1, 3, 6, 10, 15]);
  ```

  Expected: `[[1,3]]`

- **Edge/boundary case**

  ```js
  return minimumAbsDifference([3, 8, -10, 23, 19, -4, -14, 27]);
  ```

  Expected: `[[-14,-10],[19,23],[23,27]]`

**Hinglish:** Sorted nearest difference adjacent hi mil sakti hai. Gap min update aur equal gap pairs collect.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
