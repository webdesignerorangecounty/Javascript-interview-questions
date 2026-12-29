# Practice implementation of Promise.any

**Level:** Advanced · **Topics:** Promises

## Task

Resolve with the first fulfilled promise; reject with AggregateError only if all fail. Implement `myPromiseAny(promises)` and export `{ myPromiseAny }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/practice-implementation-of-promise-any.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-promise-any starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-promise-any.cjs) and compare approaches.

## Solution explained

**English:** Resolve on first fulfillment; retain rejection reasons by input index and reject when all fail.

## Example

```js
myPromiseAny([Promise.reject('a'), Promise.resolve('win')]);
```

Expected output:

```text
"win"
```

## Full sample solution

```js
async function myPromiseAny(promises) {
  return new Promise((resolve, reject) => {
    const list = Array.from(promises);
    if (!list.length) return reject(new AggregateError([], 'All rejected'));
    const errs = [];
    let failed = 0;
    list.forEach((p, i) =>
      Promise.resolve(p).then(resolve, (e) => {
        errs[i] = e;
        failed++;
        if (failed === list.length)
          reject(new AggregateError(errs, 'All rejected'));
      })
    );
  });
}

module.exports = { myPromiseAny };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await myPromiseAny([Promise.reject('a'), Promise.resolve('win')]);
  ```

  Expected: `"win"`

- **Handles alternate/edge case**

  ```js
  return await myPromiseAny([10, Promise.reject('x')]);
  ```

  Expected: `10`

- **Handles minimal/empty case**

  ```js
  try {
    await myPromiseAny([Promise.reject(1)]);
    return 'ok';
  } catch (e) {
    return e instanceof AggregateError;
  }
  ```

  Expected: `true`

**Hinglish:** Fulfillment immediately success; rejected errors index mein store aur failures count. Sab fail par AggregateError.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
