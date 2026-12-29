# Check Power of Three

**Level:** Beginner · **Topics:** Math

## Task

Return true if `n` is an integer power of 3. Implement `isPowerOfThree(n)` and export `{ isPowerOfThree }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/check-power-of-three.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs check-power-of-three starter` from the repository root.
4. Review the [sample solution](../solution/check-power-of-three.cjs) and compare approaches.

## Solution explained

**English:** Divide positive integer repeatedly by three while divisible; accept final one.

## Example

```js
[isPowerOfThree(27), isPowerOfThree(0), isPowerOfThree(9)];
```

Expected output:

```text
[true,false,true]
```

## Full sample solution

```js
function isPowerOfThree(n) {
  if (n < 1) return false;
  while (n % 3 === 0) n /= 3;
  return n === 1;
}

module.exports = { isPowerOfThree };
```

## Fixture contract

- **Standard example case**

  ```js
  return [isPowerOfThree(27), isPowerOfThree(0), isPowerOfThree(9)];
  ```

  Expected: `[true,false,true]`

- **Alternate test case**

  ```js
  return isPowerOfThree(1);
  ```

  Expected: `true`

- **Edge/boundary case**

  ```js
  return isPowerOfThree(45);
  ```

  Expected: `false`

**Hinglish:** n>0 and divisible by 3 toh n/=3 repeat. Remaining 1 power of three, other false.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
