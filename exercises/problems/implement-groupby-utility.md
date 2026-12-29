# Implement GroupBy Utility

**Level:** Beginner · **Topics:** Arrays, Objects

## Task

Group array items by a property name or iteratee function. Implement `groupBy(arr, key)` and export `{ groupBy }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
Object.keys(groupBy([{t:'a',v:1},{t:'b',v:2},{t:'a',v:3}], 't')).length;
```
Expected output:

```text
2
```

## Start

1. Open [starter code](../starter/implement-groupby-utility.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-groupby-utility starter` from the repository root.
4. Review the [sample solution](../solution/implement-groupby-utility.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return Object.keys(groupBy([{t:'a',v:1},{t:'b',v:2},{t:'a',v:3}], 't')).length;
  ```

  Expected: `2`

- **Handles alternate/edge case**

  ```js
  return groupBy([{a:1},{a:2},{a:1}], (x)=>x.a)[1].length;
  ```

  Expected: `2`

- **Handles minimal/empty case**

  ```js
  return groupBy([], 'a');
  ```

  Expected: `{}`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
