# Practice implementation of Object.entries

**Level:** Beginner · **Topics:** Objects

## Task

Implement `myEntries(obj)` and export `{ myEntries }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/practice-implementation-of-object-entries.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-object-entries starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-object-entries.cjs) and compare approaches.

## Solution explained

**English:** Collect pairs of each own enumerable string key and its value.

## Example

```js
myEntries({ a: 1, b: 2 });
```

Expected output:

```text
[["a",1],["b",2]]
```

## Full sample solution

```js
function myEntries(obj) {
  const out = [];
  for (const k of Object.keys(obj)) out.push([k, obj[k]]);
  return out;
}

module.exports = { myEntries };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return myEntries({ a: 1, b: 2 });
  ```

  Expected: `[["a",1],["b",2]]`

- **Handles alternate/edge case**

  ```js
  return myEntries({});
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return myEntries({ x: null });
  ```

  Expected: `[["x",null]]`

**Hinglish:** Object.keys se enumerable own keys, har key ke value ko [key,value] array mein add.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
