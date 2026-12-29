# Strip Null and Undefined From Object

**Level:** Beginner · **Topics:** Objects

## Task

Implement `cleanObject(obj)` and export `{ cleanObject }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/strip-null-and-undefined-from-object.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs strip-null-and-undefined-from-object starter` from the repository root.
4. Review the [sample solution](../solution/strip-null-and-undefined-from-object.cjs) and compare approaches.

## Solution explained

**English:** Copy only own entries whose values are neither null nor undefined.

## Example

```js
cleanObject({ a: 1, b: null, c: undefined, d: 0, e: '' });
```

Expected output:

```text
{"a":1,"d":0,"e":""}
```

## Full sample solution

```js
function cleanObject(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj))
    if (v !== null && v !== undefined) out[k] = v;
  return out;
}

module.exports = { cleanObject };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return cleanObject({ a: 1, b: null, c: undefined, d: 0, e: '' });
  ```

  Expected: `{"a":1,"d":0,"e":""}`

- **Handles alternate/edge case**

  ```js
  return cleanObject({ x: null });
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return cleanObject({});
  ```

  Expected: `{}`

**Hinglish:** Nullish property skip; false, 0 aur empty string preserve because meaningful values hain.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
