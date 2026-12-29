# Practice implementation of Array Some

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `mySome(arr, pred)` and export `{ mySome }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Ordinary arrays; empty slots are skipped.

## Start

1. Open [starter code](../starter/practice-implementation-of-array-some.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-array-some starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-array-some.cjs) and compare approaches.

## Solution explained

**English:** Snapshot length, skip holes, and return true as soon as an element satisfies predicate.

## Example

```js
[mySome([1, 3, 4], (x) => x % 2 === 0), mySome([1, 3], (x) => x % 2 === 0)];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function mySome(arr, pred) {
  const length = arr.length;
  if (typeof pred !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++)
    if (i in arr && pred(arr[i], i, arr)) return true;
  return false;
}

module.exports = { mySome };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [
    mySome([1, 3, 4], (x) => x % 2 === 0),
    mySome([1, 3], (x) => x % 2 === 0),
  ];
  ```

  Expected: `[true,false]`

- **Handles alternate/edge case**

  ```js
  return mySome([], () => true);
  ```

  Expected: `false`

- **Handles minimal/empty case**

  ```js
  return mySome([5], (x) => x === 5);
  ```

  Expected: `true`

- **Additional boundary regression**

  ```js
  let calls = 0;
  const result = mySome(new Array(3), () => {
    calls++;
    return true;
  });
  return [result, calls];
  ```

  Expected: `[false,0]`

**Hinglish:** Present elements mein koi predicate true toh return true; empty ya all false par false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
