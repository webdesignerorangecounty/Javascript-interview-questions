# Implement Omit Object Utility

**Level:** Beginner · **Topics:** Objects

## Task

Return a new object omitting specified keys. Implement `omit(obj, keys)` and export `{ omit }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-omit-object-utility.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-omit-object-utility starter` from the repository root.
4. Review the [sample solution](../solution/implement-omit-object-utility.cjs) and compare approaches.

## Solution explained

**English:** Make a Set of omitted keys and copy all remaining own enumerable entries.

## Example

```js
omit({ a: 1, b: 2, c: 3 }, ['b']);
```

Expected output:

```text
{"a":1,"c":3}
```

## Full sample solution

```js
function omit(obj, keys) {
  const drop = new Set(keys);
  const out = {};
  for (const [k, v] of Object.entries(obj)) if (!drop.has(k)) out[k] = v;
  return out;
}

module.exports = { omit };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return omit({ a: 1, b: 2, c: 3 }, ['b']);
  ```

  Expected: `{"a":1,"c":3}`

- **Handles alternate/edge case**

  ```js
  return omit({ a: 1 }, ['a']);
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return omit({ x: 9 }, []);
  ```

  Expected: `{"x":9}`

**Hinglish:** Remove list Set mein rakho, Object.entries se usme nahi aane wali properties new object mein copy.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
