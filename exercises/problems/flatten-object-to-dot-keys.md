# Flatten Object to Dot Keys

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Convert nested object into flat key-value pairs using dot notation. Implement `flattenObject(obj, prefix = '')` and export `{ flattenObject }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/flatten-object-to-dot-keys.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs flatten-object-to-dot-keys starter` from the repository root.
4. Review the [sample solution](../solution/flatten-object-to-dot-keys.cjs) and compare approaches.

## Solution explained

**English:** Traverse nested plain records, joining parent and child key with dots; keep leaves as values.

## Example

```js
flattenObject({ a: { b: { c: 1 } }, d: 2 });
```

Expected output:

```text
{"a.b.c":1,"d":2}
```

## Full sample solution

```js
function flattenObject(obj, prefix = '') {
  const res = {};
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? prefix + '.' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v))
      Object.assign(res, flattenObject(v, path));
    else res[path] = v;
  }
  return res;
}

module.exports = { flattenObject };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return flattenObject({ a: { b: { c: 1 } }, d: 2 });
  ```

  Expected: `{"a.b.c":1,"d":2}`

- **Handles alternate/edge case**

  ```js
  return flattenObject({ x: [1, 2] });
  ```

  Expected: `{"x":[1,2]}`

- **Handles minimal/empty case**

  ```js
  return flattenObject({});
  ```

  Expected: `{}`

**Hinglish:** Object andar object ho toh dot path extend karte jao. Primitive ya array leaf ko path key par store karo.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
