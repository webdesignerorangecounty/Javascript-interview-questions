# Prime Number Checker

**Level:** Beginner · **Topics:** Math

## Task

Implement `isPrime(n)` and export `{ isPrime }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Example

```js
[isPrime(1), isPrime(2), isPrime(17), isPrime(18)];
```
Expected output:

```text
[false,true,true,false]
```

## Start

1. Open [starter code](../starter/prime-number-checker.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs prime-number-checker starter` from the repository root.
4. Review the [sample solution](../solution/prime-number-checker.cjs) and compare approaches.

## Fixture contract

- **Handles standard input case**

  ```js
  return [isPrime(1), isPrime(2), isPrime(17), isPrime(18)];
  ```

  Expected: `[false,true,true,false]`

- **Handles alternate/edge case**

  ```js
  return isPrime(97);
  ```

  Expected: `true`

- **Handles minimal/empty case**

  ```js
  return isPrime(0);
  ```

  Expected: `false`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
