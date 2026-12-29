# Recursively Remove Undefined Keys

**Level:** Intermediate · **Topics:** Objects, Recursion

## Task

Implement `stripUndefinedDeep(obj)` and export `{ stripUndefinedDeep }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/recursively-remove-undefined-keys.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs recursively-remove-undefined-keys starter` from the repository root.
4. Review the [sample solution](../solution/recursively-remove-undefined-keys.cjs) and compare approaches.

## Solution explained

**English:** Walk arrays and records recursively, omitting undefined record properties while retaining other values.

## Example

```js
stripUndefinedDeep({ a: 1, b: undefined, c: { d: undefined, e: 2 } });
```

Expected output:

```text
{"a":1,"c":{"e":2}}
```

## Full sample solution

```js
function stripUndefinedDeep(obj) {
  if (Array.isArray(obj)) return obj.map(stripUndefinedDeep);
  if (!obj || typeof obj !== 'object') return obj;
  const out = {};
  for (const [k, v] of Object.entries(obj))
    if (v !== undefined) out[k] = stripUndefinedDeep(v);
  return out;
}

module.exports = { stripUndefinedDeep };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return stripUndefinedDeep({ a: 1, b: undefined, c: { d: undefined, e: 2 } });
  ```

  Expected: `{"a":1,"c":{"e":2}}`

- **Handles alternate/edge case**

  ```js
  return stripUndefinedDeep({ x: undefined });
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return stripUndefinedDeep(null);
  ```

  Expected: `null`

**Hinglish:** Undefined object fields drop, nested object/array recursively transform. Array positions remove karne ki claim nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
