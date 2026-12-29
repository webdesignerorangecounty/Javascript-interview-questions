# Practice implementation of Array flatMap

**Level:** Beginner · **Topics:** Arrays, Higher Order Functions

## Task

Implement `myFlatMap(arr, fn)` and export `{ myFlatMap }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/practice-implementation-of-array-flatmap.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-array-flatmap starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-array-flatmap.cjs) and compare approaches.

## Solution explained

**English:** Invoke mapper per index and expand array results by one level; append scalar results directly.

## Example

```js
myFlatMap([1, 2, 3], (x) => [x, x * 2]);
```

Expected output:

```text
[1,2,2,4,3,6]
```

## Full sample solution

```js
function myFlatMap(arr, fn) {
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    const r = fn(arr[i], i, arr);
    if (Array.isArray(r)) out.push(...r);
    else out.push(r);
  }
  return out;
}

module.exports = { myFlatMap };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return myFlatMap([1, 2, 3], (x) => [x, x * 2]);
  ```

  Expected: `[1,2,2,4,3,6]`

- **Handles alternate/edge case**

  ```js
  return myFlatMap([], (x) => x);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return myFlatMap([1, 2], (x) => x + 1);
  ```

  Expected: `[2,3]`

**Hinglish:** Callback output array ho toh spread push, scalar normal push. Ye simplified dense-array implementation hai, sparse native fidelity claim nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
