# Practice implementation of Array Filter Function

**Level:** Beginner · **Topics:** Arrays, Higher Order Functions

## Task

Write `myFilter(arr, cb)` returning matching items. Implement `myFilter(arr, cb)` and export `{ myFilter }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
myFilter([1,2,3,4], (x)=>x%2===0);
```
Expected output:

```text
[2,4]
```

## Start

1. Open [starter code](../starter/practice-implementation-of-array-filter-function.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-array-filter-function starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-array-filter-function.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return myFilter([1,2,3,4], (x)=>x%2===0);
  ```

  Expected: `[2,4]`

- **Handles alternate/edge case**

  ```js
  return myFilter([1,3], (x)=>x>5);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return myFilter(['js','go'], (s,i)=>i===1);
  ```

  Expected: `["go"]`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
