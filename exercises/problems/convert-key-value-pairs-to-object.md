# Convert Key-Value Pairs to Object

**Level:** Beginner · **Topics:** Arrays, Objects

## Task

Implement `fromPairs(pairs)` and export `{ fromPairs }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/convert-key-value-pairs-to-object.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs convert-key-value-pairs-to-object starter` from the repository root.
4. Review the [sample solution](../solution/convert-key-value-pairs-to-object.cjs) and compare approaches.

## Solution explained

**English:** Convert [key,value] pairs to properties in an object, with duplicate keys overwritten.

## Example

```js
fromPairs([
  ['a', 1],
  ['b', 2],
]);
```

Expected output:

```text
{"a":1,"b":2}
```

## Full sample solution

```js
function fromPairs(pairs) {
  const out = {};
  for (const [k, v] of pairs) out[k] = v;
  return out;
}

module.exports = { fromPairs };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return fromPairs([
    ['a', 1],
    ['b', 2],
  ]);
  ```

  Expected: `{"a":1,"b":2}`

- **Handles alternate/edge case**

  ```js
  return fromPairs([]);
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return fromPairs([['x', null]]);
  ```

  Expected: `{"x":null}`

**Hinglish:** Pairs destructure k,v aur object mein assign; duplicate key ka last value final.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
