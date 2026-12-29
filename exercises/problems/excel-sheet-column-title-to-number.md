# Excel Sheet Column Title to Number

**Level:** Beginner · **Topics:** Math, Strings

## Task

Convert Excel column header (`A`->1, `AB`->28) to integer. Implement `titleToNumber(col)` and export `{ titleToNumber }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[titleToNumber('A'), titleToNumber('AB'), titleToNumber('ZY')];
```
Expected output:

```text
[1,28,701]
```

## Start

1. Open [starter code](../starter/excel-sheet-column-title-to-number.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs excel-sheet-column-title-to-number starter` from the repository root.
4. Review the [sample solution](../solution/excel-sheet-column-title-to-number.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [titleToNumber('A'), titleToNumber('AB'), titleToNumber('ZY')];
  ```

  Expected: `[1,28,701]`

- **Alternate test case**

  ```js
  return titleToNumber('Z');
  ```

  Expected: `26`

- **Edge/boundary case**

  ```js
  return titleToNumber('FXSHRXW');
  ```

  Expected: `2147483647`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
