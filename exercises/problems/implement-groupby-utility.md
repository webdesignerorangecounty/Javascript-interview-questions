# Implement GroupBy Utility

**Level:** Beginner · **Topics:** Arrays, Objects

## Task

Group array items by a property name or iteratee function. Implement `groupBy(arr, key)` and export `{ groupBy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Returns a null-prototype dictionary; property keys are converted to strings or symbols.

## Start

1. Open [starter code](../starter/implement-groupby-utility.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-groupby-utility starter` from the repository root.
4. Review the [sample solution](../solution/implement-groupby-utility.cjs) and compare approaches.

## Solution explained

**English:** Derive a key for each item and append to a bucket in a null-prototype dictionary.

## Example

```js
Object.keys(
  groupBy(
    [
      { t: 'a', v: 1 },
      { t: 'b', v: 2 },
      { t: 'a', v: 3 },
    ],
    't'
  )
).length;
```

Expected output:

```text
2
```

## Full sample solution

```js
function groupBy(arr, key) {
  const out = Object.create(null);
  for (const item of arr) {
    const k = typeof key === 'function' ? key(item) : item[key];
    (out[k] ??= []).push(item);
  }
  return out;
}

module.exports = { groupBy };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return Object.keys(
    groupBy(
      [
        { t: 'a', v: 1 },
        { t: 'b', v: 2 },
        { t: 'a', v: 3 },
      ],
      't'
    )
  ).length;
  ```

  Expected: `2`

- **Handles alternate/edge case**

  ```js
  return groupBy([{ a: 1 }, { a: 2 }, { a: 1 }], (x) => x.a)[1].length;
  ```

  Expected: `2`

- **Handles minimal/empty case**

  ```js
  return groupBy([], 'a');
  ```

  Expected: `{}`

- **Additional boundary regression**

  ```js
  const result = groupBy(['__proto__', 'constructor', '__proto__'], (v) => v);
  return [
    result.__proto__.length,
    result.constructor.length,
    Object.getPrototypeOf(result) === null,
  ];
  ```

  Expected: `[2,1,true]`

**Hinglish:** Property ya callback se group key nikalo, corresponding array mein item push. Null prototype special keys safely store karta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
