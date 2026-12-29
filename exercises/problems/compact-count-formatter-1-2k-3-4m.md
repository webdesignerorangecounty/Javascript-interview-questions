# Compact Count Formatter (1.2K / 3.4M)

**Level:** Beginner · **Topics:** Math, Formatting

## Task

Format count into compact string (`K`, `M`) rounded to 1 decimal. Implement `formatCompact(n)` and export `{ formatCompact }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Keep function pure where expected
- Handle empty and boundary inputs cleanly

## Example

```js
[formatCompact(950), formatCompact(1500), formatCompact(2500000)];
```
Expected output:

```text
["950","1.5K","2.5M"]
```

## Start

1. Open [starter code](../starter/compact-count-formatter-1-2k-3-4m.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs compact-count-formatter-1-2k-3-4m starter` from the repository root.
4. Review the [sample solution](../solution/compact-count-formatter-1-2k-3-4m.cjs) and compare approaches.

## Fixture contract

- **Handles standard input**

  ```js
  return [formatCompact(950), formatCompact(1500), formatCompact(2500000)];
  ```

  Expected: `["950","1.5K","2.5M"]`

- **Handles alternate/edge case**

  ```js
  return formatCompact(0);
  ```

  Expected: `"0"`

- **Handles boundary case**

  ```js
  return formatCompact(1000);
  ```

  Expected: `"1K"`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
