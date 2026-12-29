# Map Over Object Values

**Level:** Beginner · **Topics:** Objects

## Task

Create a new object transforming every value with callback `(val, key)`. Implement `mapValues(obj, fn)` and export `{ mapValues }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/map-over-object-values.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs map-over-object-values starter` from the repository root.
4. Review the [sample solution](../solution/map-over-object-values.cjs) and compare approaches.

## Solution explained

**English:** Apply the mapper to each own enumerable value while retaining its key.

## Example

```js
mapValues({ a: 1, b: 2 }, (v) => v * 10);
```

Expected output:

```text
{"a":10,"b":20}
```

## Full sample solution

```js
function mapValues(obj, fn) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[k] = fn(v, k);
  return out;
}

module.exports = { mapValues };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return mapValues({ a: 1, b: 2 }, (v) => v * 10);
  ```

  Expected: `{"a":10,"b":20}`

- **Handles alternate/edge case**

  ```js
  return mapValues({ x: 'hi' }, (v, k) => k + ':' + v);
  ```

  Expected: `{"x":"x:hi"}`

- **Handles minimal/empty case**

  ```js
  return mapValues({}, (v) => v);
  ```

  Expected: `{}`

**Hinglish:** Object.entries iterate, fn(value,key) result same original key ke under new object mein store.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
