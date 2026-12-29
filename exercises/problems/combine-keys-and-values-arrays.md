# Combine Keys and Values Arrays

**Level:** Beginner · **Topics:** Arrays, Objects

## Task

Implement `zipObject(keys, vals)` and export `{ zipObject }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/combine-keys-and-values-arrays.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs combine-keys-and-values-arrays starter` from the repository root.
4. Review the [sample solution](../solution/combine-keys-and-values-arrays.cjs) and compare approaches.

## Solution explained

**English:** Pair keys with values by index, substituting null for missing or nullish values.

## Example

```js
zipObject(['a', 'b'], [1, 2]);
```

Expected output:

```text
{"a":1,"b":2}
```

## Full sample solution

```js
function zipObject(keys, vals) {
  const out = {};
  keys.forEach((k, i) => {
    out[k] = vals[i] ?? null;
  });
  return out;
}

module.exports = { zipObject };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return zipObject(['a', 'b'], [1, 2]);
  ```

  Expected: `{"a":1,"b":2}`

- **Handles alternate/edge case**

  ```js
  return zipObject(['a', 'b'], [1]);
  ```

  Expected: `{"a":1,"b":null}`

- **Handles minimal/empty case**

  ```js
  return zipObject([], []);
  ```

  Expected: `{}`

**Hinglish:** Keys list iterate karo aur corresponding vals[i] assign karo. Missing/nullish value ki jagah null; duplicate key par last wins.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
