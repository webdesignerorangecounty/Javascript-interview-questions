# Invert Object Keys and Values

**Level:** Beginner · **Topics:** Objects

## Task

Swap keys and values of a plain object. Implement `invertObject(obj)` and export `{ invertObject }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/invert-object-keys-and-values.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs invert-object-keys-and-values starter` from the repository root.
4. Review the [sample solution](../solution/invert-object-keys-and-values.cjs) and compare approaches.

## Solution explained

**English:** Swap enumerable object values and keys in a new record, with later collisions overwriting.

## Example

```js
invertObject({ a: 1, b: 2 });
```

Expected output:

```text
{"1":"a","2":"b"}
```

## Full sample solution

```js
function invertObject(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) out[String(v)] = k;
  return out;
}

module.exports = { invertObject };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return invertObject({ a: 1, b: 2 });
  ```

  Expected: `{"1":"a","2":"b"}`

- **Handles alternate/edge case**

  ```js
  return invertObject({ x: 'y' });
  ```

  Expected: `{"y":"x"}`

- **Handles minimal/empty case**

  ```js
  return invertObject({});
  ```

  Expected: `{}`

**Hinglish:** Har original value string key banao aur original key value. Same value multiple ho toh last mapping wins.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
