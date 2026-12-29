# Implement Partial Function Application

**Level:** Intermediate · **Topics:** Functions, Closures

## Task

Implement `partial(fn, ...bound)` and export `{ partial }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/implement-partial-function-application.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs implement-partial-function-application starter` from the repository root.
4. Review the [sample solution](../solution/implement-partial-function-application.cjs) and compare approaches.

## Solution explained

**English:** Capture initial arguments and return a wrapper appending the later arguments when called.

## Example

```js
const add10 = partial((a, b, c) => a + b + c, 4, 6);
return add10(5);
```

Expected output:

```text
15
```

## Full sample solution

```js
function partial(fn, ...bound) {
  return function (...rest) {
    return fn.apply(this, [...bound, ...rest]);
  };
}

module.exports = { partial };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const add10 = partial((a, b, c) => a + b + c, 4, 6);
  return add10(5);
  ```

  Expected: `15`

- **Handles alternate/edge case**

  ```js
  const greet = partial((g, n) => g + ', ' + n, 'Hi');
  return greet('Mohit');
  ```

  Expected: `"Hi, Mohit"`

- **Handles minimal/empty case**

  ```js
  return partial(() => 9)();
  ```

  Expected: `9`

**Hinglish:** Preset args closure mein retain; next call args concatenate karke original function apply. Partial application all arguments curry chain nahi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
