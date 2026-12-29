# Practice implementation of Array Map Function

**Level:** Beginner · **Topics:** Arrays, Higher Order Functions

## Task

Write `myMap(arr, cb)` mirroring `Array.prototype.map` behavior. Implement `myMap(arr, cb)` and export `{ myMap }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Supports ordinary arrays; snapshots initial length, skips absent indices, preserves holes. Not a generic species-aware native polyfill.

## Start

1. Open [starter code](../starter/practice-implementation-of-array-map-function.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-array-map-function starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-array-map-function.cjs) and compare approaches.

## Solution explained

**English:** Snapshot initial length and map only present indices into a fresh sparse array.

## Example

```js
myMap([1, 2, 3], (x, i) => x * 2 + i);
```

Expected output:

```text
[2,5,8]
```

## Full sample solution

```js
function myMap(arr, cb) {
  const length = arr.length;
  const out = new Array(length);
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++) if (i in arr) out[i] = cb(arr[i], i, arr);
  return out;
}

module.exports = { myMap };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return myMap([1, 2, 3], (x, i) => x * 2 + i);
  ```

  Expected: `[2,5,8]`

- **Handles alternate/edge case**

  ```js
  return myMap([], (x) => x);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return myMap(['a', 'b'], (s) => s.toUpperCase());
  ```

  Expected: `["A","B"]`

- **Additional boundary regression**

  ```js
  const a = [1, , 3];
  const r = myMap(a, (v, i) => {
    if (i === 0) a.push(4);
    return v * 2;
  });
  return [r.length, 1 in r, r[2]];
  ```

  Expected: `[3,false,6]`

**Hinglish:** arr length pehle save karo, holes skip aur corresponding output indices preserve. Callback result same position par.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
