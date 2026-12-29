# Express-Style Async Middleware Runner

**Level:** Advanced · **Topics:** Node.js, Async/Await

## Task

Implement `runMiddlewares(ctx, mws)` and export `{ runMiddlewares }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/express-style-async-middleware-runner.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs express-style-async-middleware-runner starter` from the repository root.
4. Review the [sample solution](../solution/express-style-async-middleware-runner.cjs) and compare approaches.

## Solution explained

**English:** Compose middleware through recursive dispatch with a guarded next callback.

## Example

```js
runMiddlewares({ log: [] }, [
  async (c, n) => {
    c.log.push(1);
    await n();
    c.log.push(3);
  },
  async (c) => {
    c.log.push(2);
  },
]);
```

Expected output:

```text
{"log":[1,2,3]}
```

## Full sample solution

```js
async function runMiddlewares(ctx, mws) {
  let index = -1;
  async function dispatch(i) {
    if (i <= index) throw new Error('next called twice');
    index = i;
    const fn = mws[i];
    if (!fn) return ctx;
    await fn(ctx, () => dispatch(i + 1));
    return ctx;
  }
  return dispatch(0);
}

module.exports = { runMiddlewares };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return await runMiddlewares({ log: [] }, [
    async (c, n) => {
      c.log.push(1);
      await n();
      c.log.push(3);
    },
    async (c) => {
      c.log.push(2);
    },
  ]);
  ```

  Expected: `{"log":[1,2,3]}`

- **Handles alternate/edge case**

  ```js
  return await runMiddlewares({ x: 1 }, []);
  ```

  Expected: `{"x":1}`

- **Handles minimal/empty case**

  ```js
  return await runMiddlewares({ x: 0 }, [
    async (c) => {
      c.x = 9;
    },
  ]);
  ```

  Expected: `{"x":9}`

**Hinglish:** Middleware ctx aur next accept karta hai; await next se downstream run, repeated next same dispatch index error.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
