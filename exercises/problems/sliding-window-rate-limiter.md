# Sliding Window Rate Limiter

**Level:** Advanced · **Topics:** Design, Timers

## Task

Implement `createRateLimiter(limit, windowMs)` and export `{ createRateLimiter }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
const allow = createRateLimiter(2, 1000); return [allow('u1', 100), allow('u1', 200), allow('u1', 300), allow('u1', 1200)];
```
Expected output:

```text
[true,true,false,true]
```

## Start

1. Open [starter code](../starter/sliding-window-rate-limiter.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs sliding-window-rate-limiter starter` from the repository root.
4. Review the [sample solution](../solution/sliding-window-rate-limiter.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  const allow = createRateLimiter(2, 1000); return [allow('u1', 100), allow('u1', 200), allow('u1', 300), allow('u1', 1200)];
  ```

  Expected: `[true,true,false,true]`

- **Handles alternate/edge case**

  ```js
  const allow = createRateLimiter(1, 500); return [allow('a', 10), allow('b', 10)];
  ```

  Expected: `[true,true]`

- **Handles minimal/empty case**

  ```js
  const allow = createRateLimiter(0, 100); return allow('a', 1);
  ```

  Expected: `false`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
