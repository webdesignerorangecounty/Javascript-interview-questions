# Count Items Matching Filter Rule

**Level:** Beginner · **Topics:** Arrays, Strings

## Task

Count `[type, color, name]` items matching `ruleKey` (`type`/`color`/`name`) == `ruleValue`. Implement `countMatches(items, key, val)` and export `{ countMatches }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-items-matching-filter-rule.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-items-matching-filter-rule starter` from the repository root.
4. Review the [sample solution](../solution/count-items-matching-filter-rule.cjs) and compare approaches.

## Solution explained

**English:** Resolve the selected field according to the exercise's rule key and count matching values.

## Example

```js
countMatches(
  [
    ['phone', 'blue', 'pixel'],
    ['computer', 'silver', 'lenovo'],
    ['phone', 'gold', 'iphone'],
  ],
  'color',
  'silver'
);
```

Expected output:

```text
1
```

## Full sample solution

```js
function countMatches(items, key, val) {
  const idx = { type: 0, color: 1, name: 2 }[key];
  return items.filter((x) => x[idx] === val).length;
}

module.exports = { countMatches };
```

## Fixture contract

- **Standard example case**

  ```js
  return countMatches(
    [
      ['phone', 'blue', 'pixel'],
      ['computer', 'silver', 'lenovo'],
      ['phone', 'gold', 'iphone'],
    ],
    'color',
    'silver'
  );
  ```

  Expected: `1`

- **Alternate test case**

  ```js
  return countMatches(
    [
      ['phone', 'blue', 'pixel'],
      ['phone', 'gold', 'iphone'],
    ],
    'type',
    'phone'
  );
  ```

  Expected: `2`

- **Edge/boundary case**

  ```js
  return countMatches([], 'name', 'x');
  ```

  Expected: `0`

**Hinglish:** Each item ka requested property compare ruleValue se; exactly match par count++. Other properties don't affect.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
