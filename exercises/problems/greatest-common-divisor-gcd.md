# Greatest Common Divisor (GCD)

**Level:** Beginner · **Topics:** Math

## Task

Implement `gcd(a, b)` and export `{ gcd }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Scope

- Handle empty/edge inputs cleanly
- Do not mutate input objects/arrays unnecessarily

## Start

1. Open [starter code](../starter/greatest-common-divisor-gcd.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs greatest-common-divisor-gcd starter` from the repository root.
4. Review the [sample solution](../solution/greatest-common-divisor-gcd.cjs) and compare approaches.

## Solution explained

**English:** Apply Euclid's algorithm, replacing the pair with divisor and remainder until remainder is zero.

## Example

```js
gcd(48, 18);
```

Expected output:

```text
6
```

## Full sample solution

```js
function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

module.exports = { gcd };
```

## Fixture contract

- **Handles standard input case**

  ```js
  return gcd(48, 18);
  ```

  Expected: `6`

- **Handles alternate/edge case**

  ```js
  return gcd(7, 13);
  ```

  Expected: `1`

- **Handles minimal/empty case**

  ```js
  return gcd(0, 5);
  ```

  Expected: `5`

**Hinglish:** GCD(a,b)=GCD(b,a%b); b zero hone par remaining absolute value gcd.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
