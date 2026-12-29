# Implement Pick Object Utility

**Level:** Beginner · **Topics:** Objects

## Task

Return a shallow object composed of picked keys. Implement `pick(obj, keys)` and export `{ pick }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-pick-object-utility.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-pick-object-utility starter` from the repository root.
4. Review the [sample solution](../solution/implement-pick-object-utility.cjs) and compare approaches.

## Solution explained

**English:** Copy only requested own keys into a new object.

## Example

```js
pick({ a: 1, b: 2, c: 3 }, ['a', 'c']);
```

Expected output:

```text
{"a":1,"c":3}
```

## Full sample solution

```js
function pick(obj, keys) {
  const out = {};
  for (const k of keys)
    if (Object.prototype.hasOwnProperty.call(obj, k)) out[k] = obj[k];
  return out;
}

module.exports = { pick };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return pick({ a: 1, b: 2, c: 3 }, ['a', 'c']);
  ```

  Expected: `{"a":1,"c":3}`

- **Handles alternate/edge case**

  ```js
  return pick({ a: 1 }, ['missing']);
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return pick({}, ['a']);
  ```

  Expected: `{}`

**Hinglish:** Keys list iterate karke hasOwn true wali property copy karo. Missing/inherited keys skip.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
