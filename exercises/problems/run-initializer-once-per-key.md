# Run Initializer Once Per Key

**Level:** Beginner · **Topics:** Closures, Map

## Task

Implement `onceByKey(fn)` and export `{ onceByKey }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/run-initializer-once-per-key.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs run-initializer-once-per-key starter` from the repository root.
4. Review the [sample solution](../solution/run-initializer-once-per-key.cjs) and compare approaches.

## Solution explained

**English:** Memoize initializer result separately per key; future calls for that key return stored value.

## Example

```js
let c = 0;
const f = onceByKey((k) => {
  c++;
  return k.toUpperCase();
});
return [f('a'), f('a'), f('b'), c];
```

Expected output:

```text
["A","A","B",2]
```

## Full sample solution

```js
function onceByKey(fn) {
  const seen = new Map();
  return (k, ...rest) => {
    if (!seen.has(k)) seen.set(k, fn(k, ...rest));
    return seen.get(k);
  };
}

module.exports = { onceByKey };
```

## Fixture contract

- **Handles standard input case**

  ```js
  let c = 0;
  const f = onceByKey((k) => {
    c++;
    return k.toUpperCase();
  });
  return [f('a'), f('a'), f('b'), c];
  ```

  Expected: `["A","A","B",2]`

- **Handles alternate/edge case**

  ```js
  const f = onceByKey(() => null);
  return [f('x'), f('x')];
  ```

  Expected: `[null,null]`

- **Handles minimal/empty case**

  ```js
  return onceByKey((k) => k)('ok');
  ```

  Expected: `"ok"`

**Hinglish:** Map key missing par fn(key,rest) execute, stored result later reuse. Different keys independent initialize.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
