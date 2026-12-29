# Practice implementation of Array findIndex

**Level:** Beginner · **Topics:** Arrays

## Task

Implement `myFindIndex(arr, pred)` and export `{ myFindIndex }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/practice-implementation-of-array-findindex.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-array-findindex starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-array-findindex.cjs) and compare approaches.

## Solution explained

**English:** Scan initial length and return the index of the first predicate success, or -1.

## Example

```js
myFindIndex([10, 20, 30], (x) => x > 15);
```

Expected output:

```text
1
```

## Full sample solution

```js
function myFindIndex(arr, pred) {
  for (let i = 0; i < arr.length; i++) if (pred(arr[i], i, arr)) return i;
  return -1;
}

module.exports = { myFindIndex };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return myFindIndex([10, 20, 30], (x) => x > 15);
  ```

  Expected: `1`

- **Handles alternate/edge case**

  ```js
  return myFindIndex([1, 2], (x) => x > 9);
  ```

  Expected: `-1`

- **Handles minimal/empty case**

  ```js
  return myFindIndex([], () => true);
  ```

  Expected: `-1`

**Hinglish:** Callback index order mein run, first truthy result ka index. findIndex holes ko undefined access de sakta hai.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
