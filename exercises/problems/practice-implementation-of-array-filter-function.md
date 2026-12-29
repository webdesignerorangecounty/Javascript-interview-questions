# Practice implementation of Array Filter Function

**Level:** Beginner · **Topics:** Arrays, Higher Order Functions

## Task

Write `myFilter(arr, cb)` returning matching items. Implement `myFilter(arr, cb)` and export `{ myFilter }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Ordinary arrays; skips absent indices and retains the value before callback mutation.

## Start

1. Open [starter code](../starter/practice-implementation-of-array-filter-function.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-array-filter-function starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-array-filter-function.cjs) and compare approaches.

## Solution explained

**English:** Visit present indices, capture original value before callback, and append accepted items.

## Example

```js
myFilter([1, 2, 3, 4], (x) => x % 2 === 0);
```

Expected output:

```text
[2,4]
```

## Full sample solution

```js
function myFilter(arr, cb) {
  const length = arr.length,
    out = [];
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++)
    if (i in arr) {
      const v = arr[i];
      if (cb(v, i, arr)) out.push(v);
    }
  return out;
}

module.exports = { myFilter };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return myFilter([1, 2, 3, 4], (x) => x % 2 === 0);
  ```

  Expected: `[2,4]`

- **Handles alternate/edge case**

  ```js
  return myFilter([1, 3], (x) => x > 5);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return myFilter(['js', 'go'], (s, i) => i === 1);
  ```

  Expected: `["go"]`

- **Additional boundary regression**

  ```js
  const a = [1, , 3];
  return myFilter(a, (v, i) => {
    if (i === 0) a[0] = 9;
    return true;
  });
  ```

  Expected: `[1,3]`

**Hinglish:** Array hole skip, value callback se pehle save. Predicate true ho toh wahi captured value result mein push.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
