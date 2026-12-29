# Count Items Matching Filter Rule

**Level:** Beginner · **Topics:** Arrays, Strings

## Task

Count `[type, color, name]` items matching `ruleKey` (`type`/`color`/`name`) == `ruleValue`. Implement `countMatches(items, key, val)` and export `{ countMatches }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
countMatches([['phone','blue','pixel'],['computer','silver','lenovo'],['phone','gold','iphone']], 'color', 'silver');
```
Expected output:

```text
1
```

## Start

1. Open [starter code](../starter/count-items-matching-filter-rule.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-items-matching-filter-rule starter` from the repository root.
4. Review the [sample solution](../solution/count-items-matching-filter-rule.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return countMatches([['phone','blue','pixel'],['computer','silver','lenovo'],['phone','gold','iphone']], 'color', 'silver');
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return countMatches([['phone','blue','pixel'],['phone','gold','iphone']], 'type', 'phone');
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return countMatches([], 'name', 'x');
  ```

  Expected: `0`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
