# Count Primes Strictly Less Than N

**Level:** Intermediate · **Topics:** Math, Arrays

## Task

Use Sieve of Eratosthenes to count primes strictly less than `n`. Implement `countPrimes(n)` and export `{ countPrimes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Example

```js
[countPrimes(10), countPrimes(0), countPrimes(2)];
```
Expected output:

```text
[4,0,0]
```

## Start

1. Open [starter code](../starter/count-primes-strictly-less-than-n.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-primes-strictly-less-than-n starter` from the repository root.
4. Review the [sample solution](../solution/count-primes-strictly-less-than-n.cjs) and compare approaches.

## Fixture contract

- **Standard example case**

  ```js
  return [countPrimes(10), countPrimes(0), countPrimes(2)];
  ```

  Expected: `[4,0,0]`

- **Alternate test case**

  ```js
  return countPrimes(20);
  ```

  Expected: `8`

- **Edge/boundary case**

  ```js
  return countPrimes(3);
  ```

  Expected: `1`

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
