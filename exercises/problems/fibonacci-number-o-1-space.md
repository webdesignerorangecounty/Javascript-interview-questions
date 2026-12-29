# Fibonacci Number (O(1) Space)

**Level:** Beginner · **Topics:** Dynamic Programming, Math

## Task

Compute the Nth Fibonacci number cleanly in O(n) time & O(1) space. Implement `fib(n)` and export `{ fib }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/fibonacci-number-o-1-space.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs fibonacci-number-o-1-space starter` from the repository root.
4. Review the [sample solution](../solution/fibonacci-number-o-1-space.cjs) and compare approaches.

## Solution explained

**English:** Start with the two base Fibonacci values and roll the pair n times.

## Example

```js
[fib(2), fib(4), fib(10)];
```

Expected output:

```text
[1,3,55]
```

## Full sample solution

```js
function fib(n) {
  if (n <= 1) return n;
  let a = 0,
    b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

module.exports = { fib };
```

## Fixture contract

- **Standard example case**

  ```js
  return [fib(2), fib(4), fib(10)];
  ```

  Expected: `[1,3,55]`

- **Alternate test case**

  ```js
  return fib(0);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return fib(1);
  ```

  Expected: `1`

**Hinglish:** Previous a,b se next a+b; pair update se O(1) variables mein nth Fibonacci.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
