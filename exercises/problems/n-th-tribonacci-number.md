# N-th Tribonacci Number

**Level:** Beginner · **Topics:** Dynamic Programming

## Task

T(n) = T(n-1) + T(n-2) + T(n-3) starting `0, 1, 1`. Implement `tribonacci(n)` and export `{ tribonacci }`.

Work against the explicitly demonstrated input/output contract. Full API compatibility, unsupported input types and arbitrary hostile inputs are not implied.

## Start

1. Open [starter code](../starter/n-th-tribonacci-number.cjs).
2. Implement the exported function.
3. Run `node scripts/check.mjs n-th-tribonacci-number starter` from the repository root.
4. Review the [sample solution](../solution/n-th-tribonacci-number.cjs) and compare approaches.

## Solution explained

**English:** Track previous three Tribonacci values and replace them with next total.

## Example

```js
[tribonacci(4), tribonacci(25)];
```

Expected output:

```text
[4,1389537]
```

## Full sample solution

```js
function tribonacci(n) {
  if (n === 0) return 0;
  if (n <= 2) return 1;
  let a = 0,
    b = 1,
    c = 1;
  for (let i = 3; i <= n; i++) {
    const d = a + b + c;
    a = b;
    b = c;
    c = d;
  }
  return c;
}

module.exports = { tribonacci };
```

## Fixture contract

- **Standard example case**

  ```js
  return [tribonacci(4), tribonacci(25)];
  ```

  Expected: `[4,1389537]`

- **Alternate test case**

  ```js
  return tribonacci(0);
  ```

  Expected: `0`

- **Edge/boundary case**

  ```js
  return tribonacci(2);
  ```

  Expected: `1`

**Hinglish:** T(n)=T(n-1)+T(n-2)+T(n-3); fixed three variables se nth result.

## Follow-up

Explain its time and space complexity, what assumptions the solution makes, and which additional edge cases you would test.

[Back to exercises](../README.md) · [Source and limits](../../SOURCES.md)
