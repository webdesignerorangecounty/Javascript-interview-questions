# Closures Countdown Stepper

**Level:** Beginner · **Topics:** Closures

## Task

Implement `countdownFrom(n)` and export `{ countdownFrom }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/closures-countdown-stepper.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs closures-countdown-stepper starter` from the repository root.
4. Review the [sample solution](../solution/closures-countdown-stepper.cjs) and compare approaches.

## Solution explained

**English:** Close over the current counter; return and decrement until zero, then remain zero.

## Example

```js
const c = countdownFrom(3);
return [c(), c(), c(), c()];
```

Expected output:

```text
[3,2,1,0]
```

## Full sample solution

```js
function countdownFrom(n) {
  let cur = n;
  return () => (cur > 0 ? cur-- : 0);
}

module.exports = { countdownFrom };
```

## Fixture contract

- **Handles standard input case**

  ```js
  const c = countdownFrom(3);
  return [c(), c(), c(), c()];
  ```

  Expected: `[3,2,1,0]`

- **Handles alternate/edge case**

  ```js
  const z = countdownFrom(0);
  return z();
  ```

  Expected: `0`

- **Handles minimal/empty case**

  ```js
  const one = countdownFrom(1);
  return [one(), one()];
  ```

  Expected: `[1,0]`

**Hinglish:** Factory n capture karti hai; each call current number return aur decrement. Zero reach ke baad zero hi.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
