# Delete Row Maxima and Sum Round Maximums

**Level:** Beginner · **Topics:** Matrix, Sorting

## Task

Repeatedly delete each row’s greatest remaining value, and add the maximum of those deleted values per round. Implement deleteGreatestValue(grid).

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/maximum-nesting-number-grid-row-max.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs maximum-nesting-number-grid-row-max starter` from the repository root.
4. Review the [sample solution](../solution/maximum-nesting-number-grid-row-max.cjs) and compare approaches.

## Solution explained

**English:** Sort each row and sum the maximum across rows at every corresponding removal round.

## Example

```js
deleteGreatestValue([
  [1, 2, 4],
  [3, 3, 1],
]);
```

Expected output:

```text
8
```

## Full sample solution

```js
function deleteGreatestValue(grid) {
  const rows = grid.map((r) => [...r].sort((a, b) => a - b));
  let ans = 0;
  for (let c = 0; c < rows[0].length; c++)
    ans += Math.max(...rows.map((r) => r[c]));
  return ans;
}

module.exports = { deleteGreatestValue };
```

## Fixture contract

- **Standard example case**

  ```js
  return deleteGreatestValue([
    [1, 2, 4],
    [3, 3, 1],
  ]);
  ```

  Expected: `8`

- **Alternate test case**

  ```js
  return deleteGreatestValue([[10]]);
  ```

  Expected: `10`

- **Edge/boundary case**

  ```js
  return deleteGreatestValue([
    [1, 2],
    [2, 1],
  ]);
  ```

  Expected: `3`

**Hinglish:** Har row ka greatest remove hota rehta hai. Rows sort karke aligned column maxima sum same score; original grid copy.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
