# Practice implementation of Array Every

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `myEvery(arr, pred)` and export `{ myEvery }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Ordinary arrays; empty slots are skipped.

## Start

1. Open [starter code](../starter/practice-implementation-of-array-every.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-array-every starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-array-every.cjs) and compare approaches.

## Solution explained

**English:** Snapshot length, skip absent indices, and terminate on first false predicate result.

## Example

```js
[myEvery([2, 4, 6], (x) => x % 2 === 0), myEvery([2, 3], (x) => x % 2 === 0)];
```

Expected output:

```text
[true,false]
```

## Full sample solution

```js
function myEvery(arr, pred) {
  const length = arr.length;
  if (typeof pred !== 'function') throw new TypeError('Callback required');
  for (let i = 0; i < length; i++)
    if (i in arr && !pred(arr[i], i, arr)) return false;
  return true;
}

module.exports = { myEvery };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return [
    myEvery([2, 4, 6], (x) => x % 2 === 0),
    myEvery([2, 3], (x) => x % 2 === 0),
  ];
  ```

  Expected: `[true,false]`

- **Handles alternate/edge case**

  ```js
  return myEvery([], () => false);
  ```

  Expected: `true`

- **Handles minimal/empty case**

  ```js
  return myEvery([1], (x) => x === 1);
  ```

  Expected: `true`

- **Additional boundary regression**

  ```js
  let calls = 0;
  const result = myEvery(new Array(3), () => {
    calls++;
    return false;
  });
  return [result, calls];
  ```

  Expected: `[true,0]`

**Hinglish:** Har present element test karo; predicate false mila toh immediately false. Empty ya only holes hain toh true.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
