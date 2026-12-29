# Resolve Object Values Async

**Level:** Intermediate · **Topics:** Promises, Objects

## Task

Implement `resolveObjectPromises(obj)` and export `{ resolveObjectPromises }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/resolve-object-values-async.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs resolve-object-values-async starter` from the repository root.
4. Review the [sample solution](../solution/resolve-object-values-async.cjs) and compare approaches.

## Solution explained

**English:** Await every property value through parallel entries and rebuild object from resolved pairs.

## Example

```js
resolveObjectPromises({ a: Promise.resolve(1), b: 2 });
```

Expected output:

```text
{"a":1,"b":2}
```

## Full sample solution

```js
async function resolveObjectPromises(obj) {
  return Promise.all(Object.entries(obj).map(async ([k, v]) => [k, await v])).then(
    Object.fromEntries
  );
}

module.exports = { resolveObjectPromises };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await resolveObjectPromises({ a: Promise.resolve(1), b: 2 });
  ```

  Expected: `{"a":1,"b":2}`

- **Handles alternate/edge case**

  ```js
  return await resolveObjectPromises({});
  ```

  Expected: `{}`

- **Handles minimal/empty case**

  ```js
  return await resolveObjectPromises({ x: Promise.resolve('hi') });
  ```

  Expected: `{"x":"hi"}`

**Hinglish:** Object.entries map async [key,await value], Promise.all complete par fromEntries. Key-value association preserved.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
