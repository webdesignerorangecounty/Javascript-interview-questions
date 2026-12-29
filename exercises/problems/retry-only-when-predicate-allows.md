# Retry Only When Predicate Allows

**Level:** Intermediate · **Topics:** Promises, Async/Await

## Task

Implement `retryIf(fn, shouldRetry, max)` and export `{ retryIf }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/retry-only-when-predicate-allows.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs retry-only-when-predicate-allows starter` from the repository root.
4. Review the [sample solution](../solution/retry-only-when-predicate-allows.cjs) and compare approaches.

## Solution explained

**English:** Retry only while failure predicate approves and retry budget remains; otherwise throw.

## Example

```js
let c = 0;
return await retryIf(
  async () => {
    c++;
    if (c === 1) throw 'TEMP';
    return 'ok';
  },
  (e) => e === 'TEMP',
  2
);
```

Expected output:

```text
"ok"
```

## Full sample solution

```js
function retryIf(fn, shouldRetry, max) {
  return (async () => {
    for (let i = 0; ; i++) {
      try {
        return await fn();
      } catch (e) {
        if (i >= max || !shouldRetry(e)) throw e;
      }
    }
  })();
}

module.exports = { retryIf };
```

## Fixture contract

- **Handles standard input case**

  ```js
  let c = 0;
  return await retryIf(
    async () => {
      c++;
      if (c === 1) throw 'TEMP';
      return 'ok';
    },
    (e) => e === 'TEMP',
    2
  );
  ```

  Expected: `"ok"`

- **Handles alternate/edge case**

  ```js
  try {
    await retryIf(
      async () => {
        throw 'FATAL';
      },
      (e) => e === 'TEMP',
      3
    );
    return 'ok';
  } catch (e) {
    return e;
  }
  ```

  Expected: `"FATAL"`

- **Handles minimal/empty case**

  ```js
  return await retryIf(
    async () => 1,
    () => true,
    1
  );
  ```

  Expected: `1`

**Hinglish:** Catch mein shouldRetry(error) aur max attempts check. Dono allowed tab retry, nahi toh original error propagate.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
