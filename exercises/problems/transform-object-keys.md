# Transform Object Keys

**Level:** Beginner · **Topics:** Objects

## Task

Transform every key in a plain object using callback `(val, key)`. Implement `mapKeys(obj, fn)` and export `{ mapKeys }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/transform-object-keys.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs transform-object-keys starter` from the repository root.
4. Review the [sample solution](../solution/transform-object-keys.cjs) and compare approaches.

## Solution explained

**English:** Compute a new key for each entry from its value and key, keeping the original value.

## Example

```js
mapKeys({ a: 1, b: 2 }, (_, k) => k.toUpperCase());
```

Expected output:

```text
{"A":1,"B":2}
```

## Full sample solution

```js
function mapKeys(obj, fn) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[fn(v, k)] = v;
  return out;
}

module.exports = { mapKeys };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return mapKeys({ a: 1, b: 2 }, (_, k) => k.toUpperCase());
  ```

  Expected: `{"A":1,"B":2}`

- **Handles alternate/edge case**

  ```js
  return mapKeys({ x: 9 }, (v, k) => k + v);
  ```

  Expected: `{"x9":9}`

- **Handles minimal/empty case**

  ```js
  return mapKeys({}, (v, k) => k);
  ```

  Expected: `{}`

**Hinglish:** Callback key map karta hai, value unchanged. Key conflict par later assignment overwrite kar sakta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
