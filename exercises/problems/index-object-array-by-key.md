# Index Object Array By Key

**Level:** Beginner · **Topics:** Arrays, Objects

## Task

Implement `keyBy(arr, key)` and export `{ keyBy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Returns a null-prototype dictionary; last duplicate wins.

## Start

1. Open [starter code](../starter/index-object-array-by-key.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs index-object-array-by-key starter` from the repository root.
4. Review the [sample solution](../solution/index-object-array-by-key.cjs) and compare approaches.

## Solution explained

**English:** Build a null-prototype lookup using derived keys, with later duplicates replacing earlier entries.

## Example

```js
keyBy(
  [
    { id: 'u1', n: 'A' },
    { id: 'u2', n: 'B' },
  ],
  'id'
).u2;
```

Expected output:

```text
{"id":"u2","n":"B"}
```

## Full sample solution

```js
function keyBy(arr, key) {
  const out = Object.create(null);
  for (const item of arr)
    out[typeof key === 'function' ? key(item) : item[key]] = item;
  return out;
}

module.exports = { keyBy };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return keyBy(
    [
      { id: 'u1', n: 'A' },
      { id: 'u2', n: 'B' },
    ],
    'id'
  ).u2;
  ```

  Expected: `{"id":"u2","n":"B"}`

- **Handles alternate/edge case**

  ```js
  return keyBy([], 'id');
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return keyBy([{ x: 9 }], (o) => o.x)['9'];
  ```

  Expected: `{"x":9}`

- **Additional boundary regression**

  ```js
  const result = keyBy([{ id: '__proto__', v: 7 }], 'id');
  return [result.__proto__.v, Object.hasOwn(result, '__proto__')];
  ```

  Expected: `[7,true]`

**Hinglish:** Property/callback se key nikalo aur item under key store; duplicate last wins, special prototype names normal keys.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
