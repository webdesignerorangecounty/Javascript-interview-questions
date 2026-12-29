# Scoped Auto-Incrementing ID Maker

**Level:** Beginner · **Topics:** Closures, Strings

## Task

Implement `idMaker(prefix = 'id')` and export `{ idMaker }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/scoped-auto-incrementing-id-maker.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs scoped-auto-incrementing-id-maker starter` from the repository root.
4. Review the [sample solution](../solution/scoped-auto-incrementing-id-maker.cjs) and compare approaches.

## Solution explained

**English:** Capture a private incrementing counter and return prefix plus incremented number per call.

## Example

```js
const gen = idMaker('item');
return [gen(), gen(), gen()];
```

Expected output:

```text
["item_1","item_2","item_3"]
```

## Full sample solution

```js
function idMaker(prefix = 'id') {
  let n = 0;
  return () => prefix + '_' + ++n;
}

module.exports = { idMaker };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const gen = idMaker('item');
  return [gen(), gen(), gen()];
  ```

  Expected: `["item_1","item_2","item_3"]`

- **Handles alternate/edge case**

  ```js
  const g2 = idMaker();
  return g2();
  ```

  Expected: `"id_1"`

- **Handles minimal/empty case**

  ```js
  const a = idMaker('a'),
    b = idMaker('a');
  return [a(), b()];
  ```

  Expected: `["a_1","a_1"]`

**Hinglish:** Closure mein n private state; next call ++n se prefix_1, prefix_2, etc. Separate factory independent.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
