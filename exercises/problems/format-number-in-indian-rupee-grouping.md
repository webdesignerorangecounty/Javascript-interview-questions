# Format Number in Indian Rupee Grouping

**Level:** Beginner · **Topics:** Strings, Math

## Task

Implement `formatInr(num)` and export `{ formatInr }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/format-number-in-indian-rupee-grouping.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs format-number-in-indian-rupee-grouping starter` from the repository root.
4. Review the [sample solution](../solution/format-number-in-indian-rupee-grouping.cjs) and compare approaches.

## Solution explained

**English:** Use Indian English number grouping and prepend rupee symbol.

## Example

```js
[formatInr(199), formatInr(125000)];
```

Expected output:

```text
["₹199","₹1,25,000"]
```

## Full sample solution

```js
function formatInr(num) {
  return '₹' + new Intl.NumberFormat('en-IN').format(num);
}

module.exports = { formatInr };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [formatInr(199), formatInr(125000)];
  ```

  Expected: `["₹199","₹1,25,000"]`

- **Handles alternate/edge case**

  ```js
  return formatInr(0);
  ```

  Expected: `"₹0"`

- **Handles minimal/empty case**

  ```js
  return formatInr(1000);
  ```

  Expected: `"₹1,000"`

**Hinglish:** Intl.NumberFormat('en-IN') lakhs/crores grouping apply, '₹' prepend. Ye display formatter, currency conversion nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
