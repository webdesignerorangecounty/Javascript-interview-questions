# Generate Pascal's Triangle Rows

**Level:** Beginner · **Topics:** Arrays, Dynamic Programming

## Task

Return the first `numRows` of Pascal's triangle. Implement `generatePascal(rows)` and export `{ generatePascal }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/generate-pascal-s-triangle-rows.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs generate-pascal-s-triangle-rows starter` from the repository root.
4. Review the [sample solution](../solution/generate-pascal-s-triangle-rows.cjs) and compare approaches.

## Solution explained

**English:** Build each Pascal row from adjacent values in the previous row, keeping edge ones.

## Example

```js
generatePascal(4);
```

Expected output:

```text
[[1],[1,1],[1,2,1],[1,3,3,1]]
```

## Full sample solution

```js
function generatePascal(rows) {
  const out = [];
  for (let i = 0; i < rows; i++) {
    const r = new Array(i + 1).fill(1);
    for (let j = 1; j < i; j++) r[j] = out[i - 1][j - 1] + out[i - 1][j];
    out.push(r);
  }
  return out;
}

module.exports = { generatePascal };
```

## Fixture contract

- **Standard example case**

  ```js
  return generatePascal(4);
  ```

  Expected: `[[1],[1,1],[1,2,1],[1,3,3,1]]`

- **Alternate test case**

  ```js
  return generatePascal(1);
  ```

  Expected: `[[1]]`

- **Edge/boundary case**

  ```js
  return generatePascal(0);
  ```

  Expected: `[]`

**Hinglish:** First/last 1; interior previous row ke do adjacent terms sum. Requested rows collect.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
