# Practice implementation of Array Reduce Function

**Level:** Intermediate · **Topics:** Arrays, Higher Order Functions

## Task

Implement `myReduce(arr, cb, initialValue)` handling omitted initialValue. Implement `myReduce(arr, cb, init)` and export `{ myReduce }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily
- Ordinary arrays; skips absent indices and throws if no initial value and no present element.

## Start

1. Open [starter code](../starter/practice-implementation-of-array-reduce-function.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-array-reduce-function starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-array-reduce-function.cjs) and compare approaches.

## Solution explained

**English:** Use explicit initial accumulator or first present element, then invoke callback over remaining present indices.

## Example

```js
myReduce([1, 2, 3, 4], (a, b) => a + b, 0);
```

Expected output:

```text
10
```

## Full sample solution

```js
function myReduce(arr, cb, init) {
  const length = arr.length;
  if (typeof cb !== 'function') throw new TypeError('Callback required');
  let i = 0,
    acc = init;
  if (arguments.length < 3) {
    while (i < length && !(i in arr)) i++;
    if (i === length) throw new TypeError('No initial or present element');
    acc = arr[i++];
  }
  for (; i < length; i++) if (i in arr) acc = cb(acc, arr[i], i, arr);
  return acc;
}

module.exports = { myReduce };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return myReduce([1, 2, 3, 4], (a, b) => a + b, 0);
  ```

  Expected: `10`

- **Handles alternate/edge case**

  ```js
  return myReduce([2, 3, 4], (a, b) => a * b);
  ```

  Expected: `24`

- **Handles minimal/empty case**

  ```js
  return myReduce([], (a, b) => a + b, 5);
  ```

  Expected: `5`

- **Additional boundary regression**

  ```js
  let throws = false;
  try {
    myReduce(new Array(3), (a, b) => a + b);
  } catch (e) {
    throws = e instanceof TypeError;
  }
  return [myReduce([, 2, , 4], (a, b) => a + b), throws];
  ```

  Expected: `[6,true]`

**Hinglish:** Initial argument ho toh use lo; nahi toh first existing slot. Empty without initial error; holes skip karke accumulator update.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
