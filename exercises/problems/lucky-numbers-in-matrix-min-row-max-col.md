# Lucky Numbers in Matrix (Min Row, Max Col)

**Level:** Beginner · **Topics:** Matrix

## Task

Return elements minimum in their row and maximum in their column. Implement `luckyNumbers(m)` and export `{ luckyNumbers }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/lucky-numbers-in-matrix-min-row-max-col.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs lucky-numbers-in-matrix-min-row-max-col starter` from the repository root.
4. Review the [sample solution](../solution/lucky-numbers-in-matrix-min-row-max-col.cjs) and compare approaches.

## Solution explained

**English:** Calculate each row minimum and each column maximum; return values satisfying both in the defined distinct-value domain.

## Example

```js
luckyNumbers([
  [3, 7, 8],
  [9, 11, 13],
  [15, 16, 17],
]);
```

Expected output:

```text
[15]
```

## Full sample solution

```js
function luckyNumbers(m) {
  const rowMins = m.map((r) => Math.min(...r));
  const out = [];
  for (let c = 0; c < m[0].length; c++) {
    let colMax = -Infinity;
    for (let r = 0; r < m.length; r++) colMax = Math.max(colMax, m[r][c]);
    if (rowMins.includes(colMax)) out.push(colMax);
  }
  return out;
}

module.exports = { luckyNumbers };
```

## Fixture contract

- **Standard example case**

  ```js
  return luckyNumbers([
    [3, 7, 8],
    [9, 11, 13],
    [15, 16, 17],
  ]);
  ```

  Expected: `[15]`

- **Alternate test case**

  ```js
  return luckyNumbers([
    [1, 10, 4, 2],
    [9, 3, 8, 7],
    [15, 16, 17, 12],
  ]);
  ```

  Expected: `[12]`

- **Edge/boundary case**

  ```js
  return luckyNumbers([[7]]);
  ```

  Expected: `[7]`

**Hinglish:** Row mins nikalo aur column maxima check. Dono sets common value lucky number (distinct input assumption).

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
