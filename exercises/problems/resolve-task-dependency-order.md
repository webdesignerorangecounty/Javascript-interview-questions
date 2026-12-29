# Resolve Task Dependency Order

**Level:** Advanced · **Topics:** Graphs, Algorithms

## Task

Implement `resolveOrder(deps)` and export `{ resolveOrder }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
resolveOrder({ app:['db','auth'], auth:['db'], db:[] });
```
Expected output:

```text
["db","auth","app"]
```

## Start

1. Open [starter code](../starter/resolve-task-dependency-order.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs resolve-task-dependency-order starter` from the repository root.
4. Review the [sample solution](../solution/resolve-task-dependency-order.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return resolveOrder({ app:['db','auth'], auth:['db'], db:[] });
  ```

  Expected: `["db","auth","app"]`

- **Handles alternate/edge case**

  ```js
  return resolveOrder({ a:[] });
  ```

  Expected: `["a"]`

- **Handles minimal/empty case**

  ```js
  try{ resolveOrder({a:['b'],b:['a']}); return false; }catch{ return true; }
  ```

  Expected: `true`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
