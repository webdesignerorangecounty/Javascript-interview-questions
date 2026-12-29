# Compare Semantic Versions

**Level:** Intermediate · **Topics:** Strings, Sorting

## Task

Compare `v1` and `v2` (`1.10.0` vs `1.2.0`), returning `-1`, `0`, or `1`. Implement `compareSemver(a, b)` and export `{ compareSemver }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
[compareSemver('1.10.0','1.2.0'), compareSemver('1.0','1.0.0')];
```
Expected output:

```text
[1,0]
```

## Start

1. Open [starter code](../starter/compare-semantic-versions.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs compare-semantic-versions starter` from the repository root.
4. Review the [sample solution](../solution/compare-semantic-versions.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return [compareSemver('1.10.0','1.2.0'), compareSemver('1.0','1.0.0')];
  ```

  Expected: `[1,0]`

- **Handles alternate/edge case**

  ```js
  return compareSemver('0.9.1','1.0.0');
  ```

  Expected: `-1`

- **Handles minimal/empty case**

  ```js
  return compareSemver('2.1.3','2.1.2');
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
