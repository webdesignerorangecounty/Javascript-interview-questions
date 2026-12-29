# Practice implementation of Promise.race

**Level:** Intermediate · **Topics:** Promises

## Task

Resolve or reject with the first settled promise in iterable. Implement `myPromiseRace(promises)` and export `{ myPromiseRace }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/practice-implementation-of-promise-race.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-promise-race starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-promise-race.cjs) and compare approaches.

## Solution explained

**English:** Attach resolve/reject handlers to every normalized promise; first settlement wins.

## Example

```js
myPromiseRace([
  new Promise((r) => setTimeout(() => r('slow'), 30)),
  Promise.resolve('fast'),
]);
```

Expected output:

```text
"fast"
```

## Full sample solution

```js
async function myPromiseRace(promises) {
  return new Promise((resolve, reject) => {
    for (const p of promises) Promise.resolve(p).then(resolve, reject);
  });
}

module.exports = { myPromiseRace };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await myPromiseRace([
    new Promise((r) => setTimeout(() => r('slow'), 30)),
    Promise.resolve('fast'),
  ]);
  ```

  Expected: `"fast"`

- **Handles alternate/edge case**

  ```js
  return await myPromiseRace([42]);
  ```

  Expected: `42`

- **Handles minimal/empty case**

  ```js
  try {
    await myPromiseRace([Promise.reject('err')]);
    return 'ok';
  } catch (e) {
    return e;
  }
  ```

  Expected: `"err"`

**Hinglish:** Har promise ko Promise.resolve se normalize aur same resolver attach. First settle output decide; losers continue.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
