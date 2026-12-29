# Count Primes Strictly Less Than N

**Level:** Intermediate · **Topics:** Math, Arrays

## Task

Use Sieve of Eratosthenes to count primes strictly less than `n`. Implement `countPrimes(n)` and export `{ countPrimes }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/count-primes-strictly-less-than-n.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs count-primes-strictly-less-than-n starter` from the repository root.
4. Review the [sample solution](../solution/count-primes-strictly-less-than-n.cjs) and compare approaches.

## Solution explained

**English:** Use sieve marking multiples of primes below n, then count unmarked candidates.

## Example

```js
[countPrimes(10), countPrimes(0), countPrimes(2)];
```

Expected output:

```text
[4,0,0]
```

## Full sample solution

```js
function countPrimes(n) {
  if (n < 3) return 0;
  const isP = new Uint8Array(n).fill(1);
  isP[0] = isP[1] = 0;
  for (let i = 2; i * i < n; i++)
    if (isP[i]) for (let j = i * i; j < n; j += i) isP[j] = 0;
  let c = 0;
  for (let i = 2; i < n; i++) c += isP[i];
  return c;
}

module.exports = { countPrimes };
```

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

**Hinglish:** 2 se prime candidates, each prime multiples composite mark. n strictly exclude, remaining count primes.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
