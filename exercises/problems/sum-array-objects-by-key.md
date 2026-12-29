# Sum Array Objects By Key

**Level:** Beginner · **Topics:** Arrays, Objects

## Task

Implement `sumBy(arr, key)` and export `{ sumBy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/sum-array-objects-by-key.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sum-array-objects-by-key starter` from the repository root.
4. Review the [sample solution](../solution/sum-array-objects-by-key.cjs) and compare approaches.

## Solution explained

**English:** Add property or callback values across items, using the exercise's missing-property fallback.

## Example

```js
sumBy([{ p: 10 }, { p: 25 }], 'p');
```

Expected output:

```text
35
```

## Full sample solution

```js
function sumBy(arr, key) {
  return arr.reduce(
    (s, item) => s + (typeof key === 'function' ? key(item) : item[key] || 0),
    0
  );
}

module.exports = { sumBy };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return sumBy([{ p: 10 }, { p: 25 }], 'p');
  ```

  Expected: `35`

- **Handles alternate/edge case**

  ```js
  return sumBy([{ v: 2 }, { v: 3 }], (x) => x.v * 2);
  ```

  Expected: `10`

- **Handles minimal/empty case**

  ```js
  return sumBy([], 'p');
  ```

  Expected: `0`

**Hinglish:** Object key ya callback se numeric measure nikalo aur reduce total. Missing property zero behavior defined hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
