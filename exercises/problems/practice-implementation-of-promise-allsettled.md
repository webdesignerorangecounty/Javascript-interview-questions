# Practice implementation of Promise.allSettled

**Level:** Intermediate · **Topics:** Promises

## Task

Return an array of `{ status: 'fulfilled'|'rejected', value|reason }` for all promises. Implement `myAllSettled(promises)` and export `{ myAllSettled }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/practice-implementation-of-promise-allsettled.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs practice-implementation-of-promise-allsettled starter` from the repository root.
4. Review the [sample solution](../solution/practice-implementation-of-promise-allsettled.cjs) and compare approaches.

## Solution explained

**English:** Convert each result into a fulfilled/rejected record, then aggregate the records in order.

## Example

```js
myAllSettled([Promise.resolve(1), Promise.reject('err')]);
```

Expected output:

```text
[{"status":"fulfilled","value":1},{"status":"rejected","reason":"err"}]
```

## Full sample solution

```js
async function myAllSettled(promises) {
  return Promise.all(
    Array.from(promises).map((p) =>
      Promise.resolve(p).then(
        (value) => ({ status: 'fulfilled', value }),
        (reason) => ({ status: 'rejected', reason })
      )
    )
  );
}

module.exports = { myAllSettled };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await myAllSettled([Promise.resolve(1), Promise.reject('err')]);
  ```

  Expected: `[{"status":"fulfilled","value":1},{"status":"rejected","reason":"err"}]`

- **Handles alternate/edge case**

  ```js
  return await myAllSettled([]);
  ```

  Expected: `[]`

- **Handles minimal/empty case**

  ```js
  return await myAllSettled([5]);
  ```

  Expected: `[{"status":"fulfilled","value":5}]`

**Hinglish:** Har input ke success/error ko status object bana ke Promise.all combine karta hai, individual rejection outer failure nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
