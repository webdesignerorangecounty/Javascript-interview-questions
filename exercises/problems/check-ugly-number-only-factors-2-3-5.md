# Check Ugly Number (Only Factors 2, 3, 5)

**Level:** Beginner · **Topics:** Math

## Task

Return true if positive integer's prime factors only include 2, 3, and 5. Implement `isUgly(n)` and export `{ isUgly }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-ugly-number-only-factors-2-3-5.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-ugly-number-only-factors-2-3-5 starter` from the repository root.
4. Review the [sample solution](../solution/check-ugly-number-only-factors-2-3-5.cjs) and compare approaches.

## Solution explained

**English:** Repeatedly divide positive number by 2,3,5 until no such factor remains; check for one.

## Example

```js
[isUgly(6), isUgly(1), isUgly(14)];
```

Expected output:

```text
[true,true,false]
```

## Full sample solution

```js
function isUgly(n) {
  if (n <= 0) return false;
  for (const p of [2, 3, 5]) while (n % p === 0) n /= p;
  return n === 1;
}

module.exports = { isUgly };
```

## Fixture contract

- **Standard example case**

  ```js
  return [isUgly(6), isUgly(1), isUgly(14)];
  ```

  Expected: `[true,true,false]`

- **Alternate test case**

  ```js
  return isUgly(0);
  ```

  Expected: `false`

- **Edge/boundary case**

  ```js
  return isUgly(-6);
  ```

  Expected: `false`

**Hinglish:** Allowed prime factors remove karte jao, final n=1 ugly number. Nonpositive false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
